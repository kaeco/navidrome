name: Build Docker image

# Builds whatever is in the repo (any theme or code change) and publishes it to
# ghcr.io/<owner>/<repo>. Runs on every push to the default branch, or manually
# from the Actions tab with your own tag and platforms.
on:
  push:
    branches: [master, main]
  workflow_dispatch:
    inputs:
      tag:
        description: 'Extra image tag (optional, e.g. vinylnight)'
        required: false
        default: ''
      platforms:
        description: 'Platforms to build (comma separated)'
        required: false
        default: 'linux/amd64'

permissions:
  contents: read
  packages: write

concurrency:
  group: build-image-${{ github.ref }}
  cancel-in-progress: true

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
        with:
          fetch-depth: 0

      - name: Work out image name and version
        run: |
          echo "IMAGE=ghcr.io/${GITHUB_REPOSITORY,,}" >> "$GITHUB_ENV"
          echo "VERSION=$(git describe --tags --always 2>/dev/null || echo ${GITHUB_SHA::7})" >> "$GITHUB_ENV"

      - name: Generate tags
        id: meta
        uses: docker/metadata-action@v5
        with:
          images: ${{ env.IMAGE }}
          tags: |
            type=raw,value=latest,enable={{is_default_branch}}
            type=ref,event=branch
            type=sha,format=short
            type=raw,value=${{ inputs.tag }},enable=${{ inputs.tag != '' }}

      - uses: docker/setup-qemu-action@v3

      - uses: docker/setup-buildx-action@v3

      - uses: docker/login-action@v3
        with:
          registry: ghcr.io
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}

      - uses: docker/build-push-action@v6
        with:
          context: .
          platforms: ${{ inputs.platforms || 'linux/amd64' }}
          push: true
          tags: ${{ steps.meta.outputs.tags }}
          labels: ${{ steps.meta.outputs.labels }}
          build-args: |
            GIT_SHA=${{ github.sha }}
            GIT_TAG=${{ env.VERSION }}
          cache-from: type=gha
          cache-to: type=gha,mode=max

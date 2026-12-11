// Vinyl Night theme for Navidrome
// Warm charcoal background, amber accent, rounded album art.
// Copy to ui/src/themes/vinylNight.js and register it in ui/src/themes/index.js

const bg = '#15130f'
const surface = '#1f1c17'
const surfaceRaised = '#2a2620'
const amber = '#f5a524'
const amberDark = '#c47f0f'
const text = '#ece6da'
const textMuted = '#a39b8b'
const divider = 'rgba(236, 230, 218, 0.08)'

const playerCss = `
.react-jinke-music-player-main svg:active, .react-jinke-music-player-main svg:hover { color: ${amber}; }
.react-jinke-music-player-main .music-player-panel { background-color: ${surface}; color: ${text}; box-shadow: 0 -4px 20px rgba(0,0,0,0.5); border-top: 1px solid ${divider}; }
.react-jinke-music-player-main .music-player-panel .panel-content .rc-slider-track, .react-jinke-music-player-main .rc-slider-track { background-color: ${amber}; }
.react-jinke-music-player-main .music-player-panel .panel-content .rc-slider-handle, .react-jinke-music-player-main .rc-slider-handle { border-color: ${amber}; background-color: ${amber}; }
.react-jinke-music-player-main .rc-slider-rail { background-color: ${surfaceRaised}; }
.react-jinke-music-player-main .music-player-panel .panel-content .img-content { border-radius: 6px; box-shadow: 0 2px 10px rgba(0,0,0,0.6); }
.react-jinke-music-player-main .audio-lists-panel { background-color: ${surface}; color: ${text}; }
.react-jinke-music-player-main .audio-lists-panel-content .audio-item.playing, .react-jinke-music-player-main .audio-lists-panel-content .audio-item.playing svg { color: ${amber}; }
.react-jinke-music-player-main .audio-lists-panel-content .audio-item:nth-child(odd) { background-color: ${bg}; }
.react-jinke-music-player-main .audio-lists-panel-content .audio-item:hover { background-color: ${surfaceRaised}; }
.react-jinke-music-player-mobile { background-color: ${bg}; color: ${text}; }
.react-jinke-music-player-mobile-cover { border-color: ${amber}; }
`

export default {
  themeName: 'Vinyl Night',
  palette: {
    type: 'dark',
    primary: { main: amber, dark: amberDark, contrastText: bg },
    secondary: { main: amber, contrastText: bg },
    background: { default: bg, paper: surface },
    text: { primary: text, secondary: textMuted },
    divider,
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    h5: { fontWeight: 700, letterSpacing: '-0.01em' },
    h6: { fontWeight: 600 },
  },
  shape: { borderRadius: 8 },
  overrides: {
    MuiAppBar: {
      colorSecondary: { backgroundColor: bg, color: text, boxShadow: 'none', borderBottom: `1px solid ${divider}` },
      colorPrimary: { backgroundColor: bg, color: text, boxShadow: 'none', borderBottom: `1px solid ${divider}` },
    },
    MuiDrawer: {
      paper: { backgroundColor: bg, borderRight: `1px solid ${divider}` },
    },
    MuiPaper: {
      root: { backgroundColor: surface },
      elevation1: { boxShadow: 'none' },
    },
    MuiButton: {
      root: { borderRadius: 999, textTransform: 'none', fontWeight: 600 },
      containedPrimary: { boxShadow: 'none', '&:hover': { boxShadow: 'none', backgroundColor: amberDark } },
      textPrimary: { color: amber },
    },
    MuiIconButton: {
      root: { '&:hover': { color: amber } },
    },
    MuiTableRow: {
      root: { '&:hover': { backgroundColor: `${surfaceRaised} !important` } },
    },
    MuiTableCell: {
      root: { borderBottom: `1px solid ${divider}` },
      head: { color: textMuted, fontWeight: 600, textTransform: 'uppercase', fontSize: '0.72rem', letterSpacing: '0.06em' },
    },
    MuiListItem: {
      button: { borderRadius: 6, '&:hover': { backgroundColor: surfaceRaised } },
    },
    MuiChip: {
      root: { backgroundColor: surfaceRaised },
    },
    RaMenuItemLink: {
      root: { color: textMuted, borderRadius: 6, margin: '2px 8px' },
      active: { color: `${amber} !important`, backgroundColor: surfaceRaised, '& svg': { color: amber } },
    },
    RaLayout: {
      content: { backgroundColor: bg },
    },
    NDAlbumGridView: {
      albumName: { color: text, fontWeight: 600 },
      albumSubtitle: { color: textMuted },
      albumContainer: { '& img': { borderRadius: 8, transition: 'transform .2s ease, box-shadow .2s ease' }, '&:hover img': { transform: 'translateY(-3px)', boxShadow: '0 8px 24px rgba(0,0,0,0.6)' } },
    },
    NDAlbumDetails: {
      root: { background: `linear-gradient(180deg, ${surfaceRaised} 0%, ${bg} 100%)`, boxShadow: 'none' },
      cover: { borderRadius: 8, boxShadow: '0 8px 30px rgba(0,0,0,0.7)' },
    },
    NDLogin: {
      main: { background: `radial-gradient(circle at 30% 20%, #3a2a10 0%, ${bg} 60%)` },
      card: { backgroundColor: surface, border: `1px solid ${divider}`, borderRadius: 12 },
      button: { borderRadius: 999 },
    },
  },
  player: {
    theme: 'dark',
    stylesheet: playerCss,
  },
}

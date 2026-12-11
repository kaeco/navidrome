// Verdant Kingdom theme for Navidrome
// Fantasy adventure feel: deep forest greens, royal gold, glowing ancient-stone cyan, parchment text.
// Copy to ui/src/themes/verdantKingdom.js and register it in ui/src/themes/index.js

const bg = '#0f1a14'
const surface = '#16251c'
const surfaceRaised = '#1f3327'
const gold = '#d4b25a'
const goldDark = '#a8882f'
const glow = '#4fd1c5'
const text = '#eae3cc'
const textMuted = '#a7a58e'
const divider = 'rgba(212, 178, 90, 0.15)'
const headingFont = '"Cinzel", "Trajan Pro", Georgia, "Times New Roman", serif'

const playerCss = `
.react-jinke-music-player-main svg:active, .react-jinke-music-player-main svg:hover { color: ${gold}; }
.react-jinke-music-player-main .music-player-panel { background: linear-gradient(180deg, ${surfaceRaised} 0%, ${bg} 100%); color: ${text}; box-shadow: 0 -4px 20px rgba(0,0,0,0.6); border-top: 1px solid ${gold}; }
.react-jinke-music-player-main .rc-slider-track { background: linear-gradient(90deg, ${goldDark}, ${glow}); }
.react-jinke-music-player-main .rc-slider-handle { border-color: ${glow}; background-color: ${glow}; box-shadow: 0 0 8px ${glow}; }
.react-jinke-music-player-main .rc-slider-rail { background-color: ${surfaceRaised}; }
.react-jinke-music-player-main .music-player-panel .panel-content .img-content { border-radius: 4px; border: 1px solid ${gold}; box-shadow: 0 0 12px rgba(212,178,90,0.25); }
.react-jinke-music-player-main .audio-lists-panel { background-color: ${surface}; color: ${text}; border: 1px solid ${divider}; }
.react-jinke-music-player-main .audio-lists-panel-content .audio-item.playing, .react-jinke-music-player-main .audio-lists-panel-content .audio-item.playing svg { color: ${glow}; }
.react-jinke-music-player-main .audio-lists-panel-content .audio-item:nth-child(odd) { background-color: ${bg}; }
.react-jinke-music-player-main .audio-lists-panel-content .audio-item:hover { background-color: ${surfaceRaised}; }
.react-jinke-music-player-mobile { background: radial-gradient(circle at 50% 30%, ${surfaceRaised} 0%, ${bg} 70%); color: ${text}; }
.react-jinke-music-player-mobile-cover { border-color: ${gold}; box-shadow: 0 0 20px rgba(79,209,197,0.3); }
`

export default {
  themeName: 'Verdant Kingdom',
  palette: {
    type: 'dark',
    primary: { main: gold, dark: goldDark, contrastText: bg },
    secondary: { main: glow, contrastText: bg },
    background: { default: bg, paper: surface },
    text: { primary: text, secondary: textMuted },
    divider,
  },
  typography: {
    fontFamily: '"Inter", "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
    h1: { fontFamily: headingFont },
    h2: { fontFamily: headingFont },
    h3: { fontFamily: headingFont },
    h4: { fontFamily: headingFont },
    h5: { fontFamily: headingFont, fontWeight: 700, letterSpacing: '0.04em' },
    h6: { fontFamily: headingFont, fontWeight: 600, letterSpacing: '0.04em' },
  },
  shape: { borderRadius: 4 },
  overrides: {
    MuiAppBar: {
      colorSecondary: { backgroundColor: bg, color: gold, boxShadow: 'none', borderBottom: `1px solid ${divider}` },
      colorPrimary: { backgroundColor: bg, color: gold, boxShadow: 'none', borderBottom: `1px solid ${divider}` },
    },
    MuiDrawer: {
      paper: { backgroundColor: bg, borderRight: `1px solid ${divider}` },
    },
    MuiPaper: {
      root: { backgroundColor: surface },
      elevation1: { boxShadow: 'none', border: `1px solid ${divider}` },
    },
    MuiButton: {
      root: { textTransform: 'uppercase', letterSpacing: '0.08em', fontWeight: 600 },
      containedPrimary: { boxShadow: 'none', border: `1px solid ${goldDark}`, '&:hover': { boxShadow: `0 0 10px rgba(212,178,90,0.4)`, backgroundColor: gold } },
      textPrimary: { color: gold },
    },
    MuiIconButton: {
      root: { '&:hover': { color: glow } },
    },
    MuiTableRow: {
      root: { '&:hover': { backgroundColor: `${surfaceRaised} !important` } },
    },
    MuiTableCell: {
      root: { borderBottom: `1px solid ${divider}` },
      head: { color: gold, fontFamily: headingFont, fontWeight: 600, fontSize: '0.75rem', letterSpacing: '0.1em' },
    },
    MuiListItem: {
      button: { '&:hover': { backgroundColor: surfaceRaised } },
    },
    MuiChip: {
      root: { backgroundColor: surfaceRaised, border: `1px solid ${divider}` },
    },
    MuiSwitch: {
      colorPrimary: { '&$checked': { color: glow }, '&$checked + $track': { backgroundColor: glow } },
    },
    RaMenuItemLink: {
      root: { color: textMuted, borderLeft: '3px solid transparent' },
      active: { color: `${gold} !important`, backgroundColor: surfaceRaised, borderLeft: `3px solid ${gold}`, '& svg': { color: glow } },
    },
    RaLayout: {
      content: { background: `radial-gradient(ellipse at top, ${surface} 0%, ${bg} 60%)` },
    },
    NDAlbumGridView: {
      albumName: { color: text, fontWeight: 600 },
      albumSubtitle: { color: textMuted },
      albumContainer: { '& img': { borderRadius: 4, border: '1px solid transparent', transition: 'border-color .2s ease, box-shadow .2s ease' }, '&:hover img': { borderColor: gold, boxShadow: '0 0 16px rgba(79,209,197,0.35)' } },
    },
    NDAlbumDetails: {
      root: { background: `linear-gradient(180deg, ${surfaceRaised} 0%, ${bg} 100%)`, boxShadow: 'none', borderBottom: `1px solid ${divider}` },
      cover: { borderRadius: 4, border: `1px solid ${gold}`, boxShadow: '0 0 30px rgba(212,178,90,0.25)' },
      recordName: { fontFamily: headingFont, letterSpacing: '0.03em' },
    },
    NDLogin: {
      main: { background: `radial-gradient(circle at 50% 30%, #23402e 0%, ${bg} 65%)` },
      card: { backgroundColor: surface, border: `1px solid ${gold}`, borderRadius: 6, boxShadow: '0 0 40px rgba(79,209,197,0.15)' },
      systemNameLink: { color: gold, fontFamily: headingFont, letterSpacing: '0.1em' },
      button: { letterSpacing: '0.1em' },
    },
  },
  player: {
    theme: 'dark',
    stylesheet: playerCss,
  },
}

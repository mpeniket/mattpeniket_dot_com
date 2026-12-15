"use client"
import { createTheme } from '@mui/material/styles';

const ink = '#14161f';

const theme = createTheme({
  palette: {
    primary: { main: '#002fa7', dark: '#001f70', contrastText: '#ffffff' },
    secondary: { main: '#2196f3' },
    text: { primary: ink, secondary: '#5b5f6e' },
    background: { default: '#ffffff', paper: '#ffffff' },
  },
  typography: {
    fontFamily: 'var(--font-sans), system-ui, sans-serif',
    h6: { fontSize: '1.75rem', fontWeight: 600, letterSpacing: '-0.02em' },
    subtitle1: { fontWeight: 600, lineHeight: 1.35 },
    body2: { lineHeight: 1.6 },
  },
  shape: { borderRadius: 0 },
  components: {
    MuiPaper: {
      styleOverrides: {
        root: {
          borderLeft: '2px solid #002fa7',
          paddingLeft: 20,
        },
      },
    },
    MuiListItem: {
      styleOverrides: {
        root: { paddingLeft: 0, paddingRight: 0, paddingTop: 16, paddingBottom: 16 },
      },
    },
    MuiListItemText: {
      styleOverrides: {
        root: { margin: 0 },
        primary: { fontWeight: 600, lineHeight: 1.4, marginBottom: 6 },
        secondary: { lineHeight: 1.6 },
      },
    },
    MuiDrawer: {
      styleOverrides: { paper: { borderLeft: 'none', paddingLeft: 0 } },
    },
    MuiAppBar: {
      styleOverrides: { root: { borderLeft: 'none', paddingLeft: 0 } },
    },
    MuiLink: {
      styleOverrides: { root: { textUnderlineOffset: '3px' } },
    },
    MuiButtonBase: {
      styleOverrides: {
        root: {
          '&.Mui-focusVisible': { outline: '2px solid #002fa7', outlineOffset: 2 },
        },
      },
    },
  },
});

export default theme;

"use client"
import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#002fa7',
      // main: '#f44336', // red color
    },
    secondary: {
      main: '#2196f3', // blue color
    },
  },
});

export default theme;
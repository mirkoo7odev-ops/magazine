import React from 'react';
import ReactDOM from 'react-dom/client';
import { CssBaseline, ThemeProvider, createTheme } from '@mui/material';
import App from './App.jsx';
import './styles.css';

const theme = createTheme({
  palette: {
    primary: { main: '#6d35e8', dark: '#5123bd', light: '#f1eaff' },
    secondary: { main: '#ffcf4a' },
    text: { primary: '#17151f', secondary: '#777482' },
    background: { default: '#faf9fc', paper: '#ffffff' },
  },
  typography: {
    fontFamily: 'Manrope, DM Sans, sans-serif',
    button: { textTransform: 'none', fontWeight: 700 },
  },
  shape: { borderRadius: 14 },
  components: {
    MuiButton: { styleOverrides: { root: { borderRadius: 12, boxShadow: 'none' } } },
    MuiCard: { styleOverrides: { root: { borderRadius: 18, boxShadow: 'none' } } },
  },
});

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App />
    </ThemeProvider>
  </React.StrictMode>,
);

import React, { useMemo, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';

export const ThemeProviderWrapper = ({ children }) => {
  const [mode, setMode] = useState(localStorage.getItem('theme') || 'light');
  const toggleMode = () => {
    const next = mode === 'light' ? 'dark' : 'light';
    setMode(next);
    localStorage.setItem('theme', next);
  };

  const theme = useMemo(()=> createTheme({
    palette: { mode, primary: { main: '#1976d2' }, secondary: { main: '#ff9800' } }
  }), [mode]);

  // If children is a function, support render-prop style; else clone element.
  const content = typeof children === 'function'
    ? children({ toggleTheme: toggleMode, themeMode: mode })
    : React.isValidElement(children)
      ? React.cloneElement(children, { toggleTheme: toggleMode, themeMode: mode })
      : children;

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div data-theme={mode}>
        {content}
      </div>
    </ThemeProvider>
  );
};

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { ThemeProviderWrapper } from './theme/ThemeProviderWrapper.jsx';
import { FlashProvider } from './context/FlashContext.jsx';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <FlashProvider>
          <ThemeProviderWrapper>
            <App />
          </ThemeProviderWrapper>
        </FlashProvider>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
);

import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';

import { AuthProvider } from './hooks/auth';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './store';

import GlobalStyle from './styles/global';
import theme from './styles/theme';

import AppRoutes from './routes';

const App: React.FC = () => (
  <ThemeProvider theme={theme}>
    <BrowserRouter>
      <AuthProvider>
        <ReduxProvider store={store}>
          <AppRoutes />
        </ReduxProvider>
      </AuthProvider>
    </BrowserRouter>

    <GlobalStyle />
  </ThemeProvider>
);

export default App;

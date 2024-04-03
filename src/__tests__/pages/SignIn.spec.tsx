import React from 'react';
import { fireEvent, render, waitFor } from '@testing-library/react';

import { ThemeProvider } from 'styled-components';
import SignIn from '../../pages/SignIn';
import theme from '../../styles/theme';

const mockedNavigate = jest.fn();

jest.mock('firebase/auth', () => {
  return {
    FacebookAuthProvider: jest.fn().mockImplementation(),
    GoogleAuthProvider: jest.fn().mockImplementation(),
    TwitterAuthProvider: jest.fn().mockImplementation(),
    signInWithPopup: jest.fn(),
    getAuth: jest.fn(),
  };
});

jest.mock('../../hooks/auth', () => {
  return {
    useAuth: () => ({
      signIn: jest.fn(),
    }),
  };
});

jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockedNavigate,
  };
});

describe('SignIn Page', () => {
  it('should be able to sign in with facebook', async () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <SignIn />
      </ThemeProvider>,
    );

    const facebookButton = getByText('Facebook');

    fireEvent.click(facebookButton);

    await waitFor(async () => {
      expect(mockedNavigate).toHaveBeenCalledWith('/home');
    });
  });

  it('should be able to sign in with twitter', async () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <SignIn />
      </ThemeProvider>,
    );

    const twitterButton = getByText('Twitter');

    fireEvent.click(twitterButton);

    await waitFor(async () => {
      expect(mockedNavigate).toHaveBeenCalledWith('/home');
    });
  });

  it('should be able to sign in with google', async () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <SignIn />
      </ThemeProvider>,
    );

    const googleButton = getByText('Google');

    fireEvent.click(googleButton);

    await waitFor(async () => {
      expect(mockedNavigate).toHaveBeenCalledWith('/home');
    });
  });
});

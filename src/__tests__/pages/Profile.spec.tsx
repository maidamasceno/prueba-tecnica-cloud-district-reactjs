import React from 'react';
import { fireEvent, render } from '@testing-library/react';

import { ThemeProvider } from 'styled-components';
import Profile from '../../pages/Profile';
import theme from '../../styles/theme';

const mockedNavigate = jest.fn();

jest.mock('../../hooks/auth', () => {
  return {
    useAuth: () => ({
      user: {
        id: 'user-id',
        displayName: 'John Doe',
        email: 'johndoe@example.com',
        photoURL: 'johndoe.png',
      },
    }),
  };
});

jest.mock('react-router-dom', () => {
  return {
    useNavigate: () => mockedNavigate,
  };
});

describe('Profile Page', () => {
  it('should be able to show the data of the logged in user', () => {
    const { getByAltText, getByTestId } = render(
      <ThemeProvider theme={theme}>
        <Profile />
      </ThemeProvider>,
    );

    const photoURL = getByAltText('Imagen del usuario');
    const spanFirstName = getByTestId('span-first-name');
    const spanLastName = getByTestId('span-last-name');
    const spanEmail = getByTestId('span-email');

    expect(photoURL).toHaveAttribute('src', 'johndoe.png');
    expect(spanFirstName.textContent).toEqual('John');
    expect(spanLastName.textContent).toEqual('Doe');
    expect(spanEmail.textContent).toEqual('johndoe@example.com');
  });

  it('should be able to go back to previous page', () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <Profile />
      </ThemeProvider>,
    );

    const goBackButton = getByText('Volver');

    fireEvent.click(goBackButton);

    expect(mockedNavigate).toHaveBeenCalledWith(-1);
  });
});

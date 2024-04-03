import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';

import User from '../../pages/User';
import theme from '../../styles/theme';

const mockedNavigate = jest.fn();
const mockedSetState = jest.fn();

jest.mock('axios', () => {
  return {
    create: jest.fn(),
    get: jest.fn().mockImplementation(),
  };
});

jest.mock('firebase/auth', () => {
  return {
    signInWithPopup: jest.fn(),
    getAuth: jest.fn(),
  };
});

jest.mock('../../store', () => {
  return {
    useAppSelector: () => ({
      id: '1',
      email: 'george.bluth@reqres.in',
      first_name: 'George',
      last_name: 'Bluth',
      avatar: 'https://reqres.in/img/faces/1-image.jpg',
    }),
    useAppDispatch: () => jest.fn(),
  };
});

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
    useParams: () => jest.fn(),
  };
});

jest.mock('react', () => {
  return {
    ...jest.requireActual('react'),
    useState: () => [false, mockedSetState],
  };
});

describe('User Page', () => {
  it('should be able to show the data of the user selected', () => {
    const { getByAltText, getByTestId } = render(
      <ThemeProvider theme={theme}>
        <User />
      </ThemeProvider>,
    );

    const avatarUrl = getByAltText('Imagen del usuario');
    const spanFirstName = getByTestId('span-first-name');
    const spanLastName = getByTestId('span-last-name');
    const spanEmail = getByTestId('span-email');

    expect(avatarUrl).toHaveAttribute(
      'src',
      'https://reqres.in/img/faces/1-image.jpg',
    );
    expect(spanFirstName.textContent).toEqual('George');
    expect(spanLastName.textContent).toEqual('Bluth');
    expect(spanEmail.textContent).toEqual('george.bluth@reqres.in');
  });

  it('should be able to go back to previous page', () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <User />
      </ThemeProvider>,
    );

    const goBackButton = getByText('Volver');

    fireEvent.click(goBackButton);

    expect(mockedNavigate).toHaveBeenCalledWith(-1);
  });

  it('should be able to open edit user modal', () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <User />
      </ThemeProvider>,
    );

    const editButton = getByText('Editar');

    fireEvent.click(editButton);

    expect(mockedSetState).toHaveBeenCalledWith(true);
  });
});

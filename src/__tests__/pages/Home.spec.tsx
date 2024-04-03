import React from 'react';
import { fireEvent, render } from '@testing-library/react';
import { ThemeProvider } from 'styled-components';

import Home from '../../pages/Home';
import theme from '../../styles/theme';

let mockedIsLoading = false;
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
      users: [
        {
          id: '1',
          email: 'george.bluth@reqres.in',
          first_name: 'George',
          last_name: 'Bluth',
          avatar: 'https://reqres.in/img/faces/1-image.jpg',
        },
        {
          id: '2',
          email: 'janet.weaver@reqres.in',
          first_name: 'Janet',
          last_name: 'Weaver',
          avatar: 'https://reqres.in/img/faces/2-image.jpg',
        },
        {
          id: '3',
          email: 'emma.wong@reqres.in',
          first_name: 'Emma',
          last_name: 'Wong',
          avatar: 'https://reqres.in/img/faces/3-image.jpg',
        },
        {
          id: '4',
          email: 'eve.holt@reqres.in',
          first_name: 'Eve',
          last_name: 'Holt',
          avatar: 'https://reqres.in/img/faces/4-image.jpg',
        },
        {
          id: '5',
          email: 'charles.morris@reqres.in',
          first_name: 'Charles',
          last_name: 'Morris',
          avatar: 'https://reqres.in/img/faces/5-image.jpg',
        },
      ],
      isLoading: mockedIsLoading,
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

describe('Home Page', () => {
  beforeEach(() => {
    mockedIsLoading = false;
  });

  it('should be able to show loading message if isLoading true', () => {
    mockedIsLoading = true;

    const { getByTestId } = render(
      <ThemeProvider theme={theme}>
        <Home />
      </ThemeProvider>,
    );

    const spanLoading = getByTestId('span-loading');

    expect(spanLoading.textContent).toEqual('Cargando...');
  });

  it('should be able to open create user modal', () => {
    const { getByText } = render(
      <ThemeProvider theme={theme}>
        <Home />
      </ThemeProvider>,
    );

    const createButton = getByText('Crear usuario');

    fireEvent.click(createButton);

    expect(mockedSetState).toHaveBeenCalledWith(true);
  });

  it('should be able to display the user cards', () => {
    const { getByTestId } = render(
      <ThemeProvider theme={theme}>
        <Home />
      </ThemeProvider>,
    );

    const userList = getByTestId('user-list');

    expect(userList.children).toHaveLength(5);
  });
});

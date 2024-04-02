import { renderHook, act } from '@testing-library/react-hooks';

import { firebaseProvider } from '../../common/constants/firebaseProvider';
import { useAuth, AuthProvider } from '../../hooks/auth';

import { signInWithPopup } from 'firebase/auth';

jest.mock('firebase/auth', () => {
  return {
    FacebookAuthProvider: jest.fn().mockImplementation(),
    GoogleAuthProvider: jest.fn().mockImplementation(),
    TwitterAuthProvider: jest.fn().mockImplementation(),
    signInWithPopup: jest.fn(),
    getAuth: jest.fn(),
  };
});

describe('Auth hook', () => {
  it('should be able to sign in with facebook', async () => {
    const apiResponse = {
      user: {
        id: 'user-id',
        displayName: 'John Doe',
        email: 'johndoe@example.com',
      },
    };

    (signInWithPopup as jest.Mock).mockResolvedValue(apiResponse);

    const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');

    const { result, waitForNextUpdate } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    result.current.signIn(firebaseProvider.facebook);

    await waitForNextUpdate();

    expect(setItemSpy).toHaveBeenCalledWith(
      '@CloudDistrict:user',
      JSON.stringify(apiResponse.user),
    );
    expect(result.current.user.email).toEqual('johndoe@example.com');
  });

  it('should be able to sign in with twitter', async () => {
    const apiResponse = {
      user: {
        id: 'user-id',
        displayName: 'John Doe',
        email: 'johndoe@example.com',
      },
    };

    (signInWithPopup as jest.Mock).mockResolvedValue(apiResponse);

    const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');

    const { result, waitForNextUpdate } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    result.current.signIn(firebaseProvider.twitter);

    await waitForNextUpdate();

    expect(setItemSpy).toHaveBeenCalledWith(
      '@CloudDistrict:user',
      JSON.stringify(apiResponse.user),
    );
    expect(result.current.user.email).toEqual('johndoe@example.com');
  });

  it('should be able to sign in with google', async () => {
    const apiResponse = {
      user: {
        id: 'user-id',
        displayName: 'John Doe',
        email: 'johndoe@example.com',
      },
    };

    (signInWithPopup as jest.Mock).mockResolvedValue(apiResponse);

    const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');

    const { result, waitForNextUpdate } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    result.current.signIn(firebaseProvider.google);

    await waitForNextUpdate();

    expect(setItemSpy).toHaveBeenCalledWith(
      '@CloudDistrict:user',
      JSON.stringify(apiResponse.user),
    );
    expect(result.current.user.email).toEqual('johndoe@example.com');
  });

  it('should restore saved data from storage when auth inits', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(key => {
      switch (key) {
        case '@CloudDistrict:user':
          return JSON.stringify({
            id: 'user-id',
            displayName: 'John Doe',
            email: 'johndoe@example.com',
          });
        default:
          return null;
      }
    });

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    expect(result.current.user.email).toEqual('johndoe@example.com');
  });

  it('should be able to sign out', () => {
    jest.spyOn(Storage.prototype, 'getItem').mockImplementation(key => {
      switch (key) {
        case '@CloudDistrict:user':
          return JSON.stringify({
            id: 'user-id',
            displayName: 'John Doe',
            email: 'johndoe@example.com',
          });
        default:
          return null;
      }
    });

    const removeItemSpy = jest.spyOn(Storage.prototype, 'removeItem');

    const { result } = renderHook(() => useAuth(), {
      wrapper: AuthProvider,
    });

    act(() => {
      result.current.signOut();
    });

    expect(removeItemSpy).toHaveBeenCalledTimes(1);
    expect(result.current.user).toBeUndefined();
  });
});

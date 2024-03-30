import React, { createContext, useCallback, useContext, useState } from 'react';
import { signInWithPopup, type User } from 'firebase/auth';

import { firebaseAuth } from '../services/firebase';
import { type IFirebaseProviderProps } from '../common/constants/firebaseProvider';

interface IAuthContextProps {
  user: User;
  signIn: (provider: IFirebaseProviderProps) => Promise<void>;
  signOut: () => void;
}

interface IAuthProviderProps {
  children: React.ReactNode;
}

interface IAuthStateProps {
  user: User;
}

const AuthContext = createContext<IAuthContextProps>({} as IAuthContextProps);

const AuthProvider: React.FC<IAuthProviderProps> = ({ children }) => {
  const [data, setData] = useState<IAuthStateProps>(() => {
    const user = localStorage.getItem('@CloudDistrict:user');

    if (user) {
      return { user: JSON.parse(user) };
    }

    return {} as IAuthStateProps;
  });

  const signIn = useCallback(
    async (firebaseProvider: IFirebaseProviderProps) => {
      const response = await signInWithPopup(firebaseAuth, firebaseProvider);
      const { user } = response;

      localStorage.setItem('@CloudDistrict:user', JSON.stringify(user));
      setData({ user });
    },
    [],
  );

  const signOut = useCallback(() => {
    localStorage.removeItem('@CloudDistrict:user');
    setData({} as IAuthStateProps);
  }, []);

  return (
    <AuthContext.Provider value={{ user: data.user, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

const useAuth = (): IAuthContextProps => {
  const context = useContext(AuthContext);
  return context;
};

export { AuthProvider, useAuth };

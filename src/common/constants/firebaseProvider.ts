import {
  FacebookAuthProvider,
  GoogleAuthProvider,
  TwitterAuthProvider,
} from 'firebase/auth';

export type IFirebaseProviderProps =
  | FacebookAuthProvider
  | TwitterAuthProvider
  | GoogleAuthProvider;

export const firebaseProvider = {
  facebook: new FacebookAuthProvider(),
  twitter: new TwitterAuthProvider(),
  google: new GoogleAuthProvider(),
};

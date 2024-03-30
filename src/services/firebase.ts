import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: 'AIzaSyDt8R_hy0Azm5giyijr6cMgi_Ey-wrNpBo',
  authDomain: 'prueba-tecnica-cloud-dis-56325.firebaseapp.com',
  projectId: 'prueba-tecnica-cloud-dis-56325',
  storageBucket: 'prueba-tecnica-cloud-dis-56325.appspot.com',
  messagingSenderId: '137384457562',
  appId: '1:137384457562:web:1d9d7c6fb7c12f18556f63',
};

const app = initializeApp(firebaseConfig);

export const firebaseAuth = getAuth(app);

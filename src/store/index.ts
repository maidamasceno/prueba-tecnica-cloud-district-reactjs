import { configureStore } from '@reduxjs/toolkit';
import {
  type TypedUseSelectorHook,
  useSelector,
  useDispatch,
} from 'react-redux';

import { reqres } from './slices/reqres';

type RootState = ReturnType<typeof store.getState>;
type AppDispatch = typeof store.dispatch;

export const store = configureStore({
  reducer: {
    reqres,
  },
});

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export const useAppDispatch: () => AppDispatch = useDispatch;

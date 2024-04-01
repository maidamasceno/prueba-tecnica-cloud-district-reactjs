import {
  type PayloadAction,
  createSlice,
  createAsyncThunk,
} from '@reduxjs/toolkit';

import { type IUserProps } from '../../common/interfaces/user';
import { type IFormData } from '../../components/UserFormModal';

import api from '../../services/api';

export interface IReqresProps {
  currentPage: number;
  recordsPerPage: number;
  totalUsers: number;
  totalPages: number;
  users: IUserProps[];
  userSelect: IUserProps;
  isLoading: boolean;
}

const initialState: IReqresProps = {
  currentPage: 1,
  recordsPerPage: 5,
  totalUsers: 0,
  totalPages: 0,
  users: [],
  userSelect: {} as IUserProps,
  isLoading: true,
};

export const loadReqres = createAsyncThunk(
  'reqres/load',
  async (currentPage: number) => {
    const response = await api.get('users', {
      params: {
        page: currentPage,
        per_page: initialState.recordsPerPage,
      },
    });

    return response.data;
  },
);

export const loadReqresById = createAsyncThunk(
  'reqres/load/:id',
  async (id: number) => {
    const response = await api.get(`users/${id}`);

    return response.data;
  },
);

export const addReqres = createAsyncThunk(
  'reqres/add',
  async (data: IFormData) => {
    const response = await api.post('/users', { user: data });

    return response.data;
  },
);

export const editReqres = createAsyncThunk(
  'reqres/edit',
  async (data: IUserProps) => {
    const { id, ...user } = data;

    const response = await api.put(`/users/${id}`, { user });

    return response.data;
  },
);

const reqresSlice = createSlice({
  name: 'reqres',
  initialState,
  reducers: {
    changePage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
    },
  },
  extraReducers(builder) {
    builder.addCase(loadReqres.pending, state => {
      state.isLoading = true;
    });

    builder.addCase(loadReqres.fulfilled, (state, action) => {
      state.currentPage = action.payload.page;
      state.recordsPerPage = action.payload.per_page;
      state.totalUsers = action.payload.total;
      state.totalPages = action.payload.total_pages;
      state.users = action.payload.data;
      state.isLoading = false;
    });

    builder.addCase(loadReqresById.fulfilled, (state, action) => {
      state.userSelect = action.payload.data;
    });

    builder.addCase(addReqres.fulfilled, (state, action) => {
      state.users = [
        ...state.users,
        { id: Number(action.payload.id), ...action.payload.user },
      ];
    });

    builder.addCase(editReqres.fulfilled, (state, action) => {
      state.userSelect = action.payload.user;
    });
  },
});

export const reqres = reqresSlice.reducer;
export const { changePage } = reqresSlice.actions;

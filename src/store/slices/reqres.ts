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

const currentPageLocal = localStorage.getItem('@CloudDistrict:currentPage');
const initialState: IReqresProps = {
  currentPage: currentPageLocal ? Number(currentPageLocal) : 1,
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
    const { total_pages } = (
      await api.get('users', {
        params: {
          page: 1,
          per_page: initialState.recordsPerPage,
        },
      })
    ).data;

    return { ...response.data, total_pages };
  },
);

export const editReqres = createAsyncThunk(
  'reqres/edit',
  async (data: IUserProps) => {
    const { id, ...user } = data;

    const response = await api.patch(`/users/${id}`, { user });

    return response.data;
  },
);

const reqresSlice = createSlice({
  name: 'reqres',
  initialState,
  reducers: {
    changePage: (state, action: PayloadAction<number>) => {
      state.currentPage = action.payload;
      localStorage.setItem(
        '@CloudDistrict:currentPage',
        JSON.stringify(action.payload),
      );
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

    builder.addCase(loadReqresById.rejected, state => {
      state.userSelect = {} as IUserProps;
    });

    builder.addCase(loadReqresById.fulfilled, (state, action) => {
      state.userSelect = action.payload.data;
    });

    builder.addCase(addReqres.fulfilled, (state, action) => {
      if (state.users.length < state.recordsPerPage) {
        state.users = [
          ...state.users,
          { id: action.payload.id, ...action.payload.user },
        ];
      }

      if (action.payload.total_pages !== state.totalPages) {
        state.totalPages = action.payload.total_pages;
      }
    });

    builder.addCase(editReqres.fulfilled, (state, action) => {
      state.userSelect = action.payload.user;
    });
  },
});

export const reqres = reqresSlice.reducer;
export const { changePage } = reqresSlice.actions;

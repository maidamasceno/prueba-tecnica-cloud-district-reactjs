import { type IUserProps } from '../../../common/interfaces/user';
import {
  type IReqresProps,
  changePage,
  reqres as reducer,
  loadReqres,
  loadReqresById,
  addReqres,
  editReqres,
} from '../../../store/slices/reqres';

jest.mock('axios', () => {
  return {
    create: jest.fn(),
    get: jest.fn().mockImplementation(),
  };
});

const initialState: IReqresProps = {
  currentPage: 1,
  recordsPerPage: 5,
  totalUsers: 0,
  totalPages: 0,
  users: [],
  userSelect: {} as IUserProps,
  isLoading: true,
};

const payloadLoadReqres = {
  page: 1,
  per_page: 5,
  total: 12,
  total_pages: 3,
  data: [
    {
      id: 1,
      email: 'george.bluth@reqres.in',
      first_name: 'George',
      last_name: 'Bluth',
      avatar: 'https://reqres.in/img/faces/1-image.jpg',
    },
    {
      id: 2,
      email: 'janet.weaver@reqres.in',
      first_name: 'Janet',
      last_name: 'Weaver',
      avatar: 'https://reqres.in/img/faces/2-image.jpg',
    },
    {
      id: 3,
      email: 'emma.wong@reqres.in',
      first_name: 'Emma',
      last_name: 'Wong',
      avatar: 'https://reqres.in/img/faces/3-image.jpg',
    },
    {
      id: 4,
      email: 'eve.holt@reqres.in',
      first_name: 'Eve',
      last_name: 'Holt',
      avatar: 'https://reqres.in/img/faces/4-image.jpg',
    },
    {
      id: 5,
      email: 'charles.morris@reqres.in',
      first_name: 'Charles',
      last_name: 'Morris',
      avatar: 'https://reqres.in/img/faces/5-image.jpg',
    },
  ],
};

describe('reqres slice', () => {
  it('should be able change currentPage', () => {
    const currentPage = 2;

    const setItemSpy = jest.spyOn(Storage.prototype, 'setItem');
    const state = reducer(initialState, changePage(currentPage));

    expect(setItemSpy).toHaveBeenCalledWith(
      '@CloudDistrict:currentPage',
      JSON.stringify(currentPage),
    );
    expect(state.currentPage).toEqual(currentPage);
  });

  it('should be able set isLoading true when loadReqres is pending', () => {
    const action = {
      type: loadReqres.pending.type,
    };
    const state = reducer(initialState, action);

    expect(state.isLoading).toEqual(true);
  });

  it('should be able set isLoading false when loadReqres is fulfilled', () => {
    const action = {
      type: loadReqres.fulfilled.type,
      payload: payloadLoadReqres,
    };
    const state = reducer(initialState, action);

    expect(state.isLoading).toEqual(false);
  });

  it('should be able set users when loadReqres is fulfilled', () => {
    const action = {
      type: loadReqres.fulfilled.type,
      payload: payloadLoadReqres,
    };
    const state = reducer(initialState, action);

    expect(state.users).toEqual(payloadLoadReqres.data);
  });

  it('should be able set a user when loadReqresById is fulfilled', () => {
    const action = {
      type: loadReqresById.fulfilled.type,
      payload: {
        data: {
          id: 1,
          email: 'george.bluth@reqres.in',
          first_name: 'George',
          last_name: 'Bluth',
          avatar: 'https://reqres.in/img/faces/1-image.jpg',
        },
      },
    };
    const state = reducer(initialState, action);

    expect(state.userSelect).toEqual({
      id: 1,
      email: 'george.bluth@reqres.in',
      first_name: 'George',
      last_name: 'Bluth',
      avatar: 'https://reqres.in/img/faces/1-image.jpg',
    });
  });

  it('should be able set {} as IUserProps when loadReqresById is rejected', () => {
    const action = {
      type: loadReqresById.rejected.type,
    };
    const state = reducer(initialState, action);

    expect(state.userSelect).toEqual({} as IUserProps);
  });

  it('should be able add new user when addReqres is fulfilled', () => {
    const action = {
      type: addReqres.fulfilled.type,
      payload: {
        data: {
          email: 'johndoe@example.com',
          first_name: 'John',
          last_name: 'Doe',
          avatar: 'https://reqres.in/img/faces/johndoe.jpg',
        },
        total_pages: 1,
      },
    };
    const state = reducer(
      {
        ...initialState,
        users: [
          {
            id: 1,
            email: 'george.bluth@reqres.in',
            first_name: 'George',
            last_name: 'Bluth',
            avatar: 'https://reqres.in/img/faces/1-image.jpg',
          },
          {
            id: 2,
            email: 'janet.weaver@reqres.in',
            first_name: 'Janet',
            last_name: 'Weaver',
            avatar: 'https://reqres.in/img/faces/2-image.jpg',
          },
        ],
      },
      action,
    );

    expect(state.users.length).toEqual(3);
  });

  it('should be able to add a new page when addReqres is fulfilled and the last page contains recordsPerPage', () => {
    const action = {
      type: addReqres.fulfilled.type,
      payload: {
        data: {
          email: 'johndoe@example.com',
          first_name: 'John',
          last_name: 'Doe',
          avatar: 'https://reqres.in/img/faces/johndoe.jpg',
        },
        total_pages: 2,
      },
    };
    const state = reducer(
      {
        ...initialState,
        users: [
          {
            id: 1,
            email: 'george.bluth@reqres.in',
            first_name: 'George',
            last_name: 'Bluth',
            avatar: 'https://reqres.in/img/faces/1-image.jpg',
          },
          {
            id: 2,
            email: 'janet.weaver@reqres.in',
            first_name: 'Janet',
            last_name: 'Weaver',
            avatar: 'https://reqres.in/img/faces/2-image.jpg',
          },
          {
            id: 3,
            email: 'emma.wong@reqres.in',
            first_name: 'Emma',
            last_name: 'Wong',
            avatar: 'https://reqres.in/img/faces/3-image.jpg',
          },
          {
            id: 4,
            email: 'eve.holt@reqres.in',
            first_name: 'Eve',
            last_name: 'Holt',
            avatar: 'https://reqres.in/img/faces/4-image.jpg',
          },
          {
            id: 5,
            email: 'charles.morris@reqres.in',
            first_name: 'Charles',
            last_name: 'Morris',
            avatar: 'https://reqres.in/img/faces/5-image.jpg',
          },
        ],
      },
      action,
    );

    expect(state.totalPages).toEqual(2);
  });

  it('should be able update a user when editReqres is fulfilled', () => {
    const action = {
      type: editReqres.fulfilled.type,
      payload: {
        user: {
          email: 'johndoe@example.com',
        },
      },
    };
    const state = reducer(initialState, action);

    expect(state.userSelect.email).toEqual('johndoe@example.com');
  });
});

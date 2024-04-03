import React, { useCallback, useEffect, useState } from 'react';
import { type SubmitHandler } from 'react-hook-form';
import { FaPlus } from 'react-icons/fa6';

import { useAppDispatch, useAppSelector } from '../../store';
import { loadReqres, addReqres, changePage } from '../../store/slices/reqres';

import ContainerPageHeader from '../../components/ContainerPageHeader/index';
import Title from '../../components/Title';
import Button from '../../components/Button';
import UserCard from '../../components/UserCard';
import Pagination from '../../components/Pagination';
import UserFormModal, { type IFormData } from '../../components/UserFormModal';

import { Content, ContentHeader, UserList } from './styles';

const Home: React.FC = () => {
  const dispatch = useAppDispatch();

  const { users, currentPage, totalPages, isLoading } = useAppSelector(
    state => state.reqres,
  );

  const [openCreateUserModal, setOpenCreateUserModal] = useState(false);

  const handleOpenCreateUserModal = useCallback(() => {
    setOpenCreateUserModal(!openCreateUserModal);
  }, [openCreateUserModal, setOpenCreateUserModal]);

  const handleCreateUser: SubmitHandler<IFormData> = useCallback(
    async (data: IFormData) => {
      dispatch(addReqres(data));
      handleOpenCreateUserModal();
    },
    [dispatch, handleOpenCreateUserModal],
  );

  useEffect(() => {
    dispatch(loadReqres(currentPage));
  }, [currentPage, dispatch]);

  return (
    <ContainerPageHeader>
      <Content>
        <ContentHeader>
          <Title title="Usuarios Reqres" />

          <Button icon={FaPlus} onClick={handleOpenCreateUserModal} secondary>
            Crear usuario
          </Button>
        </ContentHeader>

        {isLoading ? (
          <span data-testid="span-loading">Cargando...</span>
        ) : (
          <>
            <UserList data-testid="user-list">
              {users.map(user => (
                <li key={user.id}>
                  <UserCard user={user} />
                </li>
              ))}
            </UserList>

            <Pagination
              totalPages={totalPages}
              currentPage={currentPage}
              changePage={async page => dispatch(changePage(page))}
            />
          </>
        )}

        {openCreateUserModal && (
          <UserFormModal
            title="Crear usuario"
            handleOpenModal={handleOpenCreateUserModal}
            handleSubmitForm={handleCreateUser}
          />
        )}
      </Content>
    </ContainerPageHeader>
  );
};

export default Home;

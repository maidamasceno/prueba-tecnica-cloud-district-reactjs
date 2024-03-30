import React, { useCallback, useEffect, useState } from 'react';
import { type SubmitHandler } from 'react-hook-form';
import { FaPlus } from 'react-icons/fa6';

import api from '../../services/api';
import { type IUserProps } from '../../common/interfaces/user';

import ContainerPage from '../../components/ContainerPage/index';
import Title from '../../components/Title';
import Button from '../../components/Button';
import UserCard from '../../components/UserCard';
import Pagination from '../../components/Pagination';
import UserFormModal, { type IFormData } from '../../components/UserFormModal';

import { Content, ContentHeader, UserList } from './styles';

const Home: React.FC = () => {
  const recordsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [users, setUsers] = useState<IUserProps[]>([]);
  const [openCreateUserModal, setOpenCreateUserModal] = useState(false);

  const handleOpenCreateUserModal = useCallback(() => {
    setOpenCreateUserModal(!openCreateUserModal);
  }, [openCreateUserModal, setOpenCreateUserModal]);

  const handleCreateUser: SubmitHandler<IFormData> = useCallback(
    async (data: IFormData) => {
      const response = await api.post('/users', { user: data });
      setUsers([...users, response.data.user]);
      handleOpenCreateUserModal();
    },
    [handleOpenCreateUserModal, users],
  );

  useEffect(() => {
    api
      .get('users', {
        params: {
          page: currentPage,
          per_page: recordsPerPage,
        },
      })
      .then(response => {
        const data = response.data;
        setCurrentPage(data.page);
        setTotalPages(data.total_pages);
        setUsers(data.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, [currentPage]);

  return (
    <ContainerPage>
      <Content>
        <ContentHeader>
          <Title title="Listado de usuarios Reqres" />

          <Button icon={FaPlus} onClick={handleOpenCreateUserModal} secondary>
            Crear usuario
          </Button>
        </ContentHeader>

        <UserList>
          {users.map(user => (
            <li key={user.id}>
              <UserCard user={user} />
            </li>
          ))}
        </UserList>

        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />

        {openCreateUserModal && (
          <UserFormModal
            title="Crear usuario"
            handleOpenModal={handleOpenCreateUserModal}
            handleSubmitForm={handleCreateUser}
          />
        )}
      </Content>
    </ContainerPage>
  );
};

export default Home;

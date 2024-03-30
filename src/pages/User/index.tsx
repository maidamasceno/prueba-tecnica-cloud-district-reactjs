import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { type SubmitHandler } from 'react-hook-form';
import { FaAngleLeft, FaPen } from 'react-icons/fa6';

import api from '../../services/api';
import { type IUserProps } from '../../common/interfaces/user';

import ContainerPage from '../../components/ContainerPage/index';
import Title from '../../components/Title';
import Button from '../../components/Button';
import UserImg from '../../components/UserImg';
import UserFormModal, { type IFormData } from '../../components/UserFormModal';

import { Content, Actions, UserContent, UserData } from './styles';

const User: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState<IUserProps>({} as IUserProps);
  const [openEditUserModal, setOpenEditUserModal] = useState(false);

  const handleGoBack = useCallback(() => {
    navigate('/home');
  }, [navigate]);

  const handleOpenEditUserModal = useCallback(() => {
    setOpenEditUserModal(!openEditUserModal);
  }, [openEditUserModal, setOpenEditUserModal]);

  const handleEditUser: SubmitHandler<IFormData> = useCallback(
    async (data: IFormData) => {
      const response = await api.put(`/users/${user.id}`, { user: data });
      setUser(response.data.user);
      handleOpenEditUserModal();
    },
    [handleOpenEditUserModal, user.id],
  );

  useEffect(() => {
    if (!id) {
      console.warn('id is empty');
    } else {
      api
        .get(`users/${id}`)
        .then(response => {
          const data = response.data;
          setUser(data.data);
        })
        .catch(error => {
          console.log(error);
        });
    }
  }, [id]);

  return (
    <ContainerPage>
      <Content>
        <Actions>
          <Button icon={FaAngleLeft} onClick={handleGoBack} secondary>
            Volver
          </Button>

          <Button icon={FaPen} onClick={handleOpenEditUserModal} secondary>
            Editar
          </Button>
        </Actions>

        <Title title={`${user.first_name} ${user.last_name}`} />

        <UserContent>
          <div>
            <UserImg avatarUrl={user.avatar} size={260} borderRadiusNone />
          </div>

          <UserData>
            <strong>Nombre:</strong>
            <span>{user.first_name}</span>

            <strong>Apellido:</strong>
            <span>{user.last_name}</span>

            <strong>Email:</strong>
            <span>{user.email}</span>
          </UserData>
        </UserContent>

        {openEditUserModal && (
          <UserFormModal
            title="Editar usuario"
            handleOpenModal={handleOpenEditUserModal}
            handleSubmitForm={handleEditUser}
            defaultValues={user}
          />
        )}
      </Content>
    </ContainerPage>
  );
};

export default User;

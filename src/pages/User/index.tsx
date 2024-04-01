import React, { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { type SubmitHandler } from 'react-hook-form';
import { FaAngleLeft, FaPen } from 'react-icons/fa6';

import { useAppDispatch, useAppSelector } from '../../store';
import { loadReqresById, editReqres } from '../../store/slices/reqres';

import ContainerPageHeader from '../../components/ContainerPageHeader/index';
import Title from '../../components/Title';
import Button from '../../components/Button';
import UserImg from '../../components/UserImg';
import UserFormModal, { type IFormData } from '../../components/UserFormModal';

import { Content, Actions, UserContent, UserData } from './styles';

const User: React.FC = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const dispatch = useAppDispatch();

  const user = useAppSelector(state => state.reqres.userSelect);

  const [openEditUserModal, setOpenEditUserModal] = useState(false);

  const handleGoBack = useCallback(() => {
    navigate('/home');
  }, [navigate]);

  const handleOpenEditUserModal = useCallback(() => {
    setOpenEditUserModal(!openEditUserModal);
  }, [openEditUserModal, setOpenEditUserModal]);

  const handleEditUser: SubmitHandler<IFormData> = useCallback(
    async (data: IFormData) => {
      dispatch(editReqres({ id: Number(id), ...data }));
      handleOpenEditUserModal();
    },
    [dispatch, handleOpenEditUserModal, id],
  );

  useEffect(() => {
    if (id) {
      dispatch(loadReqresById(Number(id)));
    }
  }, [dispatch, id]);

  return (
    <ContainerPageHeader>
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
    </ContainerPageHeader>
  );
};

export default User;

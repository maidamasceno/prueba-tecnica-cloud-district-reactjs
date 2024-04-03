import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaAngleLeft } from 'react-icons/fa6';

import { useAuth } from '../../hooks/auth';

import ContainerPageHeader from '../../components/ContainerPageHeader/index';
import Title from '../../components/Title';
import Button from '../../components/Button';
import UserImg from '../../components/UserImg';

import { Content, Actions, UserContent, UserData } from './styles';

const Profile: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleGoBack = useCallback(() => {
    navigate(-1);
  }, [navigate]);

  return (
    <ContainerPageHeader>
      <Content>
        <Actions>
          <Button icon={FaAngleLeft} onClick={handleGoBack} secondary>
            Volver
          </Button>
        </Actions>

        <Title title={user.displayName as string} />

        <UserContent>
          <div>
            <UserImg
              avatarUrl={user.photoURL}
              alt="Imagen del usuario"
              size={260}
              borderRadiusNone
            />
          </div>

          <UserData>
            <strong>Nombre:</strong>
            <span data-testid="span-first-name">
              {user.displayName?.split(' ')[0]}
            </span>

            <strong>Apellido:</strong>
            <span data-testid="span-last-name">
              {user.displayName?.split(' ')[1]}
            </span>

            <strong>Email:</strong>
            <span data-testid="span-email">{user.email}</span>
          </UserData>
        </UserContent>
      </Content>
    </ContainerPageHeader>
  );
};

export default Profile;

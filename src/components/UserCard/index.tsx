import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';

import UserImg from '../UserImg';

import { type IUserProps } from '../../common/interfaces/user';

import { Container, UserContent, UserData } from './styles';

interface IUserCardProps {
  user: IUserProps;
}

const UserCard: React.FC<IUserCardProps> = ({ user }) => {
  const { id, avatar, first_name, last_name, email } = user;
  const navigate = useNavigate();

  const handleViewUser = useCallback(() => {
    navigate(`/user/${id}`);
  }, [id, navigate]);

  return (
    <Container onClick={handleViewUser}>
      <UserContent>
        <UserImg avatarUrl={avatar} size={60} />

        <UserData>
          <strong>{`${first_name} ${last_name}`}</strong>
          <small>{email}</small>
        </UserData>
      </UserContent>
    </Container>
  );
};

export default UserCard;

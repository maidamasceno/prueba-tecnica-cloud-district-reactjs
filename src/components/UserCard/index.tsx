import React from 'react';

import { Container, Content, UserImg, UserData } from './styles';

interface IUserProps {
  avatar: string;
  name: string;
  email: string;
}

const UserCard: React.FC<IUserProps> = ({ avatar, name, email }) => {
  return (
    <Container>
      <Content>
        <UserImg src={avatar} alt="avatar" />

        <UserData>
          <span>{name}</span>
          <span>{email}</span>
        </UserData>
      </Content>
    </Container>
  );
};

export default UserCard;

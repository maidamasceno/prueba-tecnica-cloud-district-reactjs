import React from 'react';

import UserImg from '../UserImg';

import { Container, Content, Logo, User, UserData } from './styles';
import theme from '../../styles/theme';

import logoImg from '../../assets/logo.svg';

const Header: React.FC = () => {
  const user = {
    displayName: 'John Doe',
    email: 'johndoe@teste.com',
    photoURL: undefined,
  };

  return (
    <Container>
      <Content>
        <Logo>
          <img src={logoImg} alt="Cloud District" width={120} />
        </Logo>

        <User>
          <UserData>
            <strong>{user.displayName}</strong>
            <small>{user.email}</small>
          </UserData>

          <UserImg
            avatarUrl={user.photoURL}
            size={60}
            sizeMobile={48}
            color={theme.colors.white}
          />
        </User>
      </Content>
    </Container>
  );
};

export default Header;

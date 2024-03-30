import React from 'react';

import { useAuth } from '../../hooks/auth';
import logoImg from '../../assets/logo.svg';
import UserImg from '../UserImg';

import { Container, Content, Logo, User, UserData } from './styles';
import theme from '../../styles/theme';

const Header: React.FC = () => {
  const { user } = useAuth();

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

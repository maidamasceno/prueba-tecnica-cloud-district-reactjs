import React, { useCallback, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaChevronDown, FaUser, FaPowerOff } from 'react-icons/fa6';

import { useAuth } from '../../hooks/auth';

import UserImg from '../UserImg';
import Button from '../Button';

import logoImg from '../../assets/logo.svg';

import {
  Container,
  Content,
  Logo,
  UserContent,
  UserButton,
  UserData,
  UserMenu,
  UserMenuDecoration,
  MenuContent,
} from './styles';
import theme from '../../styles/theme';

const Header: React.FC = () => {
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const [openModalSignOut, setOpenModalSignOut] = useState(false);

  const handleOpenModalSignOut = useCallback(() => {
    setOpenModalSignOut(!openModalSignOut);
  }, [openModalSignOut]);

  const handleNavigateToProfile = useCallback(() => {
    navigate('/profile');
  }, [navigate]);

  const handleNavigateToLogin = useCallback(() => {
    signOut();
  }, [signOut]);

  return (
    <Container>
      <Content>
        <Logo>
          <img src={logoImg} alt="Cloud District" width={120} />
        </Logo>

        <UserContent>
          <UserButton onClick={handleOpenModalSignOut}>
            <UserData>
              Hola,
              <strong>{user.displayName}</strong>
            </UserData>

            <UserImg
              avatarUrl={user.photoURL}
              size={60}
              sizeMobile={48}
              color={theme.colors.white}
              alt="Imagen del profile"
            />

            <FaChevronDown
              color={theme.colors.white}
              style={{ marginLeft: '8px' }}
            />
          </UserButton>

          {openModalSignOut && (
            <UserMenu>
              <UserMenuDecoration />

              <MenuContent>
                <Button
                  icon={FaUser}
                  color={theme.colors.white}
                  textColor={theme.colors.secondary}
                  onClick={handleNavigateToProfile}
                >
                  Perfil
                </Button>
                <Button
                  icon={FaPowerOff}
                  color={theme.colors.white}
                  textColor={theme.colors.secondary}
                  onClick={handleNavigateToLogin}
                >
                  Salir
                </Button>
              </MenuContent>
            </UserMenu>
          )}
        </UserContent>
      </Content>
    </Container>
  );
};

export default Header;

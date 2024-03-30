import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaAngleLeft } from 'react-icons/fa6';

import Title from '../../components/Title';
import Button from '../../components/Button';

import {
  Container,
  Content,
  ContentDescription,
  ContentButtons,
} from './styles';
import theme from '../../styles/theme';

import logoImg from '../../assets/logo.svg';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  const handleNavigateToLogin = useCallback(() => {
    navigate('/');
  }, [navigate]);

  return (
    <Container>
      <Content>
        <img src={logoImg} alt="Cloud District" width={120} />

        <ContentDescription>
          <Title title="¡Ups!" />

          <span>No se pudo encontrar esta ruta. ¿Tomamos otro camino?</span>

          <ContentButtons>
            <Button
              icon={FaAngleLeft}
              color={theme.colors.white}
              textColor={theme.colors.secondary}
              onClick={handleNavigateToLogin}
            >
              Volver a la Web
            </Button>
          </ContentButtons>
        </ContentDescription>
      </Content>
    </Container>
  );
};

export default NotFound;

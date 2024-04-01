import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaAngleLeft } from 'react-icons/fa6';

import ContainerPageBasic from '../../components/ContainerPageBasic';
import Title from '../../components/Title';
import Button from '../../components/Button';

import { ContentHeader, ContentDescription } from './styles';
import theme from '../../styles/theme';

import logoImg from '../../assets/logo.svg';

const NotFound: React.FC = () => {
  const navigate = useNavigate();

  const handleNavigateToLogin = useCallback(() => {
    navigate('/');
  }, [navigate]);

  return (
    <ContainerPageBasic>
      <ContentHeader>
        <img src={logoImg} alt="Cloud District" width={120} />
      </ContentHeader>

      <ContentDescription>
        <Title title="¡Ups!" />

        <span>No se pudo encontrar esta ruta. ¿Tomamos otro camino?</span>

        <Button
          icon={FaAngleLeft}
          color={theme.colors.white}
          textColor={theme.colors.secondary}
          onClick={handleNavigateToLogin}
        >
          Volver a la Web
        </Button>
      </ContentDescription>
    </ContainerPageBasic>
  );
};

export default NotFound;

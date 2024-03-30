import React, { useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaFacebook, FaXTwitter, FaGoogle } from 'react-icons/fa6';

import { useAuth } from '../../hooks/auth';
import {
  type IFirebaseProviderProps,
  firebaseProvider,
} from '../../common/constants/firebaseProvider';

import Title from '../../components/Title';
import Button from '../../components/Button';

import { Container, Content, ContentHeader, ContentButtons } from './styles';
import theme from '../../styles/theme';

import logoImg from '../../assets/logo.svg';

const SignIn: React.FC = () => {
  const { signIn } = useAuth();
  const navigate = useNavigate();

  const handleSignIn = useCallback(
    async (provider: IFirebaseProviderProps) => {
      await signIn(provider);
      navigate('/home');
    },
    [navigate, signIn],
  );

  return (
    <Container>
      <Content>
        <ContentHeader>
          <img src={logoImg} alt="Cloud District" width={120} />
          <Title title="SignIn" color={theme.colors.white} />
        </ContentHeader>

        <ContentButtons>
          <Button
            icon={FaFacebook}
            sizeIcon={24}
            color={theme.colors.facebook}
            onClick={() => {
              handleSignIn(firebaseProvider.facebook);
            }}
          >
            Facebook con error
          </Button>
          <Button
            icon={FaXTwitter}
            sizeIcon={24}
            color={theme.colors.twitter}
            onClick={() => {
              handleSignIn(firebaseProvider.twitter);
            }}
          >
            Twitter
          </Button>
          <Button
            icon={FaGoogle}
            sizeIcon={24}
            color={theme.colors.google}
            onClick={() => {
              handleSignIn(firebaseProvider.google);
            }}
          >
            Google
          </Button>
        </ContentButtons>
      </Content>
    </Container>
  );
};

export default SignIn;

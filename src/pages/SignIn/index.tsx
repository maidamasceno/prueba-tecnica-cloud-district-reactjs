import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaFacebook, FaXTwitter, FaGoogle } from 'react-icons/fa6';
import {
  FacebookAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  TwitterAuthProvider,
  type User,
} from 'firebase/auth';

import { auth } from '../../services/firebase';
import Title from '../../components/Title';
import Button from '../../components/Button';

import { Container, Content, ContentHeader, ContentButtons } from './styles';
import theme from '../../styles/theme';

import logoImg from '../../assets/logo.svg';

const SignIn: React.FC = () => {
  const [user, setUser] = useState<User>({} as User);
  const navigate = useNavigate();

  const handleProviderSignIn = (
    provider: FacebookAuthProvider | TwitterAuthProvider | GoogleAuthProvider,
  ): void => {
    signInWithPopup(auth, provider)
      .then(result => {
        setUser(result.user);
        navigate('/');
      })
      .catch(error => {
        console.log(error);
      });
  };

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
              handleProviderSignIn(new FacebookAuthProvider());
            }}
          >
            Facebook con error
          </Button>
          <Button
            icon={FaXTwitter}
            sizeIcon={24}
            color={theme.colors.twitter}
            onClick={() => {
              handleProviderSignIn(new TwitterAuthProvider());
            }}
          >
            Twitter
          </Button>
          <Button
            icon={FaGoogle}
            sizeIcon={24}
            color={theme.colors.google}
            onClick={() => {
              handleProviderSignIn(new GoogleAuthProvider());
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

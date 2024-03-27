import React, { useState } from 'react';
import { FaFacebook, FaXTwitter, FaGoogle } from 'react-icons/fa6';
import {
  FacebookAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
  TwitterAuthProvider,
  type User,
} from 'firebase/auth';

import { auth } from '../../services/firebase';
import Button from '../../components/Button/indext';

import {
  Container,
  Content,
  ContentTitle,
  Title,
  ContentButtons,
} from './styles';

const SignIn: React.FC = () => {
  const [user, setUser] = useState<User>({} as User);

  const handleProviderSignIn = (
    provider: FacebookAuthProvider | TwitterAuthProvider | GoogleAuthProvider,
  ): void => {
    signInWithPopup(auth, provider)
      .then(result => {
        setUser(result.user);
      })
      .catch(error => {
        console.log(error);
      });
  };

  return (
    <Container>
      <Content>
        <ContentTitle>
          <img
            src="https://clouddistrict.com/hubfs/raw_assets/public/themes/kumo-ku/assets/images/icons/logocdwh.svg"
            alt="Cloud District"
            width={120}
          />
          <Title>
            Sign<span>In</span>
          </Title>
        </ContentTitle>

        <ContentButtons>
          <Button
            color="#3b5999"
            onClick={() => {
              handleProviderSignIn(new FacebookAuthProvider());
            }}
          >
            <FaFacebook size={22} color="#fff" />
            Facebook
          </Button>
          <Button
            color="#5aa5eb"
            onClick={() => {
              handleProviderSignIn(new TwitterAuthProvider());
            }}
          >
            <FaXTwitter size={22} color="#fff" />
            Twitter
          </Button>
          <Button
            color="#dc4b38"
            onClick={() => {
              handleProviderSignIn(new GoogleAuthProvider());
            }}
          >
            <FaGoogle size={22} color="#fff" />
            Google
          </Button>
        </ContentButtons>
      </Content>
    </Container>
  );
};

export default SignIn;

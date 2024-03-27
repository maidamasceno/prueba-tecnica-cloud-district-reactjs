import React from 'react';
import { FaCircleUser } from 'react-icons/fa6';

import { Container, Content, Logo, User, UserData, UserImg } from './styles';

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
          <img
            src="https://clouddistrict.com/hubfs/raw_assets/public/themes/kumo-ku/assets/images/icons/logocdwh.svg"
            alt="Cloud District"
            width={120}
          />
        </Logo>

        <User>
          <UserData>
            <strong>{user.displayName}</strong>
            <small>{user.email}</small>
          </UserData>

          <UserImg>
            {user.photoURL ? (
              <img src={user.photoURL} alt="Foto del usuario" />
            ) : (
              <FaCircleUser size={60} color="#fff" />
            )}
          </UserImg>
        </User>
      </Content>
    </Container>
  );
};

export default Header;

import styled from 'styled-components';

export const Container = styled.div`
  position: absolute;
  top: 0;

  width: 100%;
  height: 100px;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  background-color: #14072b;
`;

export const Content = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  width: 60%;

  @media (max-width: 850px) {
    width: 80%;
  }

  @media (max-width: 550px) {
    width: 84%;
  }
`;

export const Logo = styled.div`
  @media (max-width: 550px) {
    img {
      width: 100px;
    }
  }
`;

export const User = styled.div`
  display: flex;
  align-items: center;
`;

export const UserData = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  margin-right: 18px;
  color: #fff;

  @media (max-width: 550px) {
    margin-right: 12px;
  }
`;

export const UserImg = styled.div`
  img {
    width: 60px;
    border-radius: 100%;
  }

  @media (max-width: 550px) {
    img {
      width: 48px;
    }

    svg {
      width: 48px;
    }
  }
`;

import styled from 'styled-components';

export const Container = styled.div`
  height: 100vh;

  display: flex;
  flex-direction: column;
  align-items: center;

  margin-top: 140px;
`;

export const Content = styled.div`
  width: 60%;

  display: flex;
  flex-direction: column;

  @media (max-width: 850px) {
    width: 80%;
  }

  @media (max-width: 550px) {
    width: 84%;
  }
`;

export const Title = styled.h1`
  font-size: 24px;

  span {
    text-decoration: underline #affc41;
  }
`;

export const UserList = styled.ul`
  margin-top: 24px;
  list-style: none;

  li + li {
    margin-top: 18px;
  }
`;

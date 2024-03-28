import styled from 'styled-components';

export const Container = styled.div``;

export const Content = styled.div`
  display: flex;
`;

export const UserImg = styled.img`
  width: 60px;
  border-radius: 100%;
  margin-right: 18px;
`;

export const UserData = styled.div`
  display: flex;
  flex-direction: column;

  @media (max-width: 550px) {
    margin-right: 12px;
  }
`;

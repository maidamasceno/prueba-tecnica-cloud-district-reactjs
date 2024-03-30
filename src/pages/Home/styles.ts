import styled from 'styled-components';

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

export const ContentHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 550px) {
    flex-direction: column;
    align-items: stretch;

    button {
      margin-top: 8px;
    }
  }
`;

export const UserList = styled.ul`
  margin-top: 24px;
  list-style: none;

  li + li {
    margin-top: 14px;
  }
`;

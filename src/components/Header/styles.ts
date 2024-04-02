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

  background: ${({ theme }) => theme.colors.secondary};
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

  img {
    background-color: black;
    display: flex;
    align-items: center;
    justify-content: end !important;
  }
`;

export const UserData = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;

  margin-right: 18px;
  color: ${({ theme }) => theme.colors.white};

  @media (max-width: 550px) {
    margin-right: 8px;
    font-size: 14px;

    small {
      font-size: 12px;
    }
  }
`;

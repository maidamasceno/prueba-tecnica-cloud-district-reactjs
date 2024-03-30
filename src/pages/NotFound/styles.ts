import styled from 'styled-components';

export const Container = styled.div`
  height: 100vh;

  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;

  background-image: url('https://clouddistrict.com/hs-fs/hubfs/PERSONAS%20-%20v3-02.jpg?width=1713&height=922&name=PERSONAS%20-%20v3-02.jpg');
  background-repeat: no-repeat;
  background-size: cover;
`;

export const Content = styled.div`
  position: absolute;
  right: 0;

  height: 100%;
  width: 40%;

  display: flex;
  flex-direction: column;
  justify-content: center;

  background: ${({ theme }) => theme.colors.secondary};
  padding: 0 6%;

  @media (max-width: 920px) {
    bottom: 0;

    height: 70%;
    width: 100%;

    padding: 0 20%;
  }

  @media (max-width: 650px) {
    padding: 0 8%;
  }
`;

export const ContentDescription = styled.div`
  color: ${({ theme }) => theme.colors.white};
  margin-top: 24px;

  h1 {
    margin-bottom: 8px;
  }
`;

export const ContentButtons = styled.div`
  display: flex;
  flex-direction: column;
  margin-top: 24px;

  button + button {
    margin-top: 4px;
  }
`;

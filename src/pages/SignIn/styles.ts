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

  background-color: #14072b;
  padding: 0px 6%;

  @media (max-width: 920px) {
    bottom: 0;

    height: 70%;
    width: 100%;

    padding: 0px 20%;
  }

  @media (max-width: 650px) {
    padding: 0px 8%;
  }
`;

export const ContentTitle = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 120px;
`;

export const Title = styled.h1`
  font-size: 24px;
  color: #fff;

  span {
    text-decoration: underline #affc41;
  }
`;

export const ContentButtons = styled.div`
  display: flex;
  flex-direction: column;

  button + button {
    margin-top: 4px;
  }
`;

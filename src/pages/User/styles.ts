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

export const Actions = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
`;

export const UserContent = styled.div`
  display: flex;
  margin-top: 24px;

  @media (max-width: 550px) {
    flex-direction: column;

    div {
      width: 100%;
      height: auto;

      img {
        width: 100%;
        height: auto;
      }
    }
  }
`;

export const UserImgContent = styled.div`
  margin-top: 12px;
`;

export const UserData = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-left: 24px;

  span + strong {
    margin-top: 12px;
  }

  @media (max-width: 550px) {
    margin-left: 0;
    margin-top: 18px;
  }
`;

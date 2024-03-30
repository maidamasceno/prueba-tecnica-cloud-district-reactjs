import styled from 'styled-components';

export const Container = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);

  width: 100%;
  height: 100%;

  display: flex;
  justify-content: center;
  align-items: center;

  background: ${({ theme }) => theme.colors.overlay};
`;

export const Content = styled.div`
  width: 400px;
  height: 700px;
  position: relative;

  display: flex;
  flex-direction: column;
  justify-content: center;
  padding: 0 48px;

  background: ${({ theme }) => theme.colors.white};
  border-radius: 8px;

  @media (max-width: 550px) {
    width: 350px;
    padding: 0 36px;
  }
`;

export const ContentHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  button {
    display: flex;
    align-items: center;
    justify-content: center;

    background: transparent;
    border: 0;

    &:hover {
      opacity: 0.8;
    }
  }
`;

export const Form = styled.form`
  width: 100%;
`;

export const UserContent = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 24px;
`;

export const UserData = styled.div`
  width: 100%;
  margin: 8px 0;
`;

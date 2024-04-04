import styled from 'styled-components';

export const Container = styled.div`
  position: fixed;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;

  display: flex;
  justify-content: center;
  align-items: center;

  background: ${({ theme }) => theme.colors.overlay};
`;

export const Content = styled.div`
  width: 400px;
  min-height: auto;
  padding: 24px 32px;

  background: ${({ theme }) => theme.colors.white};
  border-radius: 8px;

  @media (max-width: 550px) {
    width: 84%;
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

  button {
    margin-top: 28px;
  }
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

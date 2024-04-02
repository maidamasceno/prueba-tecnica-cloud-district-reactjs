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

export const UserContent = styled.div`
  display: block;
  align-items: center;
`;

export const UserButton = styled.button`
  display: flex;
  align-items: center;
  justify-content: end;

  background: transparent;
  border: 0;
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

export const UserMenu = styled.div`
  display: flex;
  flex-direction: column;
  align-items: end;
`;

export const UserMenuDecoration = styled.div`
  width: 0px;
  height: 0px;

  margin-right: 20%;
  margin-bottom: -10px;

  border-left: 10px solid transparent;
  border-right: 10px solid transparent;
  border-bottom: 10px solid ${({ theme }) => theme.colors.white};
`;

export const MenuContent = styled.div`
  position: absolute;
  margin-top: 8px;
  width: 140px;

  border-radius: 4px;
  background: ${({ theme }) => theme.colors.white};
  box-shadow: 4px 4px 8px rgba(0, 0, 0, 0.2);

  button {
    height: auto;
    justify-content: start;
    padding: 8px 16px;

    &:first-child {
      border-radius: 4px 4px 0 0;
    }

    &:last-child {
      border-radius: 0 0 4px 4px;
    }

    &:hover {
      opacity: 1;
      background: ${({ theme }) => theme.colors.overlay};
    }
  }
`;

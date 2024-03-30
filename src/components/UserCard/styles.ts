import styled from 'styled-components';

export const Container = styled.button`
  width: 100%;

  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.secondary};
  border-radius: 8px;

  &:hover {
    background: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
    border-radius: 8px;
    cursor: pointer;
  }
`;

export const UserContent = styled.div`
  display: flex;
  align-items: center;
  padding: 8px 14px;
`;

export const UserData = styled.div`
  display: flex;
  flex-direction: column;
  align-items: start;
  justify-content: center;
  margin-left: 18px;

  @media (max-width: 550px) {
    margin-right: 12px;
  }
`;

import styled, { css } from 'styled-components';

interface IContentInputProps {
  $isFocused: boolean;
  $isError: boolean;
}

export const Container = styled.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
`;

export const Title = styled.span`
  font-size: 14px;
  font-weight: 700;
  color: ${({ theme }) => theme.colors.secondary};
`;

export const ContentInput = styled.div<IContentInputProps>`
  display: flex;
  width: 100%;
  height: 40px;

  padding: 4px 8px;
  margin-top: 4px;

  border: 1px solid ${({ theme }) => theme.colors.secondary};
  border-radius: 4px;

  input {
    width: 100%;
    background: transparent;
    border: 0;
    color: ${({ theme }) => theme.colors.secondary};
    font-size: 14px;

    &::placeholder {
      color: ${({ theme }) => theme.colors.overlay};
    }
  }

  input:-webkit-autofill {
    -webkit-box-shadow: inset 0 0 0 30px ${({ theme }) => theme.colors.white};
  }

  ${props =>
    props.$isFocused &&
    css`
      border-color: ${({ theme }) => theme.colors.primary};
    `}

  ${props =>
    props.$isError &&
    css`
      border-color: ${({ theme }) => theme.colors.error};
    `}
`;

export const Error = styled.span`
  display: flex;
  margin-top: 2px;
  margin-bottom: -20px;

  font-size: 12px;
  color: ${({ theme }) => theme.colors.error};
`;

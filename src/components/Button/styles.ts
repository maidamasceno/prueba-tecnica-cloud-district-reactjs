import styled, { css } from 'styled-components';

interface IContainerProps {
  $color: string;
  $textColor: string;
  $secondary: boolean;
}

export const Container = styled.button<IContainerProps>`
  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  height: 56px;

  border: 0;
  border-radius: 6px;
  color: ${props => props.$textColor};
  background: ${props => props.$color};

  transition: background-color 0.2s;

  svg {
    margin-right: 8px;
  }

  &:hover {
    opacity: 0.8;
  }

  ${props =>
    props.$secondary &&
    css`
      width: auto;
      height: auto;
      padding: 4px 8px;

      border: 1px solid ${({ theme }) => theme.colors.secondary};
      color: ${({ theme }) => theme.colors.secondary};
      background: transparent;
      font-weight: 500;

      &:hover {
        opacity: 1;
        border-color: ${({ theme }) => theme.colors.primary};
      }
    `}
`;

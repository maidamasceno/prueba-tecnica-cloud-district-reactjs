import styled from 'styled-components';

interface IContainerProps {
  $color: string;
}

export const Container = styled.button<IContainerProps>`
  display: flex;
  align-items: center;
  justify-content: center;

  color: ${props => props.$color};
  background: transparent;
  border: 0;

  transition: background-color 0.2s;

  &:hover {
    opacity: 0.8;
  }
`;

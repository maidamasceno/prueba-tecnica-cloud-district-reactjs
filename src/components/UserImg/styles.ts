import styled, { css } from 'styled-components';

interface IContainerProps {
  $size: number;
  $sizeMobile: number | undefined;
  $borderRadiusNone: boolean;
}

export const Container = styled.div<IContainerProps>`
  display: flex;
  align-items: center;
  justify-content: center;

  width: ${props => `${props.$size}px`};
  height: ${props => `${props.$size}px`};

  img,
  svg {
    object-fit: cover;

    width: ${props => `${props.$size}px`};
    height: ${props => `${props.$size}px`};

    ${props =>
      !props.$borderRadiusNone &&
      css`
        border-radius: 100%;
      `}

    @media (max-width: 550px) {
      width: ${props => props.$sizeMobile && `${props.$sizeMobile}px`};
      height: ${props => props.$sizeMobile && `${props.$sizeMobile}px`};
    }
  }

  @media (max-width: 550px) {
    width: ${props => props.$sizeMobile && `${props.$sizeMobile}px`};
    height: ${props => props.$sizeMobile && `${props.$sizeMobile}px`};
  }
`;

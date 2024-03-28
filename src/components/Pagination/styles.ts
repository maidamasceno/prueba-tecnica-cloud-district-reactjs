import styled, { css } from 'styled-components';

interface IPageNumberListProps {
  $pageActive?: boolean;
}

export const Container = styled.div`
  position: absolute;
  left: 0;
  bottom: 0;

  display: flex;
  align-items: center;
  justify-content: center;

  width: 100%;
  margin-bottom: 48px;
`;

export const Content = styled.ul`
  width: 60%;

  display: flex;
  align-items: center;
  justify-content: center;

  list-style: none;
  transition: background-color 0.2s;

  li {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  li + li {
    margin-left: 8px;
  }

  :hover {
    cursor: pointer;
    background: #14072b;
    color: #fff;
  }

  @media (max-width: 850px) {
    width: 80%;
  }

  @media (max-width: 550px) {
    width: 84%;
  }
`;

export const PrevAndNextPage = styled.li<IPageNumberListProps>`
  width: 40px;
  height: 40px;

  border: 1px solid #14072b;
  border-radius: 4px;
`;

export const PageItem = styled.li<IPageNumberListProps>`
  width: 40px;
  height: 40px;

  border: 1px solid #14072b;
  border-radius: 4px;

  transition: background-color 0.2s;

  ${props =>
    props.$pageActive &&
    css`
      background: #affc41;
      font-weight: 500;
    `}
`;

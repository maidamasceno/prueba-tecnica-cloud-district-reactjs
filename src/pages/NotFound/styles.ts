import styled from 'styled-components';

export const ContentHeader = styled.div`
  display: flex;
  margin-bottom: 24px;
`;

export const ContentDescription = styled.div`
  color: ${({ theme }) => theme.colors.white};

  span {
    display: inline-block;
    margin: 8px 0 24px 0;
  }
`;

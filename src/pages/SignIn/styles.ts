import styled from 'styled-components';

export const ContentHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 120px;
`;

export const ContentButtons = styled.div`
  display: flex;
  flex-direction: column;

  button + button {
    margin-top: 4px;
  }
`;

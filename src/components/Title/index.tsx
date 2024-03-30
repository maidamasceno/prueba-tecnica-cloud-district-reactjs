import React, { type HTMLAttributes } from 'react';

import { Container } from './styles';

interface ITitleProps extends HTMLAttributes<HTMLHeadingElement> {
  title: string;
  color?: string;
}

const Title: React.FC<ITitleProps> = ({ title, color, ...rest }) => (
  <Container style={{ color }} {...rest}>
    {title}
  </Container>
);

export default Title;

import React, { type ButtonHTMLAttributes } from 'react';

import { Container } from './styles';

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  color: string;
}

const Button: React.FC<IButtonProps> = ({ color, children, ...rest }) => (
  <Container type="button" style={{ background: color }} {...rest}>
    {children}
  </Container>
);

export default Button;

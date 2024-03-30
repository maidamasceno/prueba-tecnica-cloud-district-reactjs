import React, { type ButtonHTMLAttributes } from 'react';
import { type IconBaseProps } from 'react-icons';

import { Container } from './styles';
import theme from '../../styles/theme';

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon?: React.ComponentType<IconBaseProps>;
  sizeIcon?: number;
  color?: string;
  secondary?: boolean;
}

const Button: React.FC<IButtonProps> = ({
  icon: Icon,
  sizeIcon,
  color = theme.colors.secondary,
  secondary = false,
  children,
  ...rest
}) => (
  <Container type="button" $color={color} $secondary={secondary} {...rest}>
    {Icon && <Icon size={sizeIcon} />}
    {children}
  </Container>
);

export default Button;

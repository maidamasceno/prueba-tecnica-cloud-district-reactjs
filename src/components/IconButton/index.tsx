import React, { type ButtonHTMLAttributes } from 'react';
import { type IconBaseProps } from 'react-icons';

import { Container } from './styles';
import theme from '../../styles/theme';

interface IButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ComponentType<IconBaseProps>;
  color?: string;
}

const IconButton: React.FC<IButtonProps> = ({
  icon: Icon,
  color = theme.colors.secondary,
  ...rest
}) => (
  <Container type="button" $color={color} {...rest}>
    <Icon size={22} />
  </Container>
);

export default IconButton;

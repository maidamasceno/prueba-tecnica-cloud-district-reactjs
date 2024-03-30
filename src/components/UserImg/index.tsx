import React from 'react';
import { FaCircleUser } from 'react-icons/fa6';

import { Container } from './styles';
import theme from '../../styles/theme';

interface IUserImgProps {
  avatarUrl: string | undefined;
  size: number;
  sizeMobile?: number;
  color?: string;
  borderRadiusNone?: boolean;
}

const UserImg: React.FC<IUserImgProps> = ({
  avatarUrl,
  size,
  sizeMobile,
  color,
  borderRadiusNone = false,
}) => (
  <Container
    $size={size}
    $sizeMobile={sizeMobile}
    $borderRadiusNone={borderRadiusNone}
  >
    {avatarUrl ? (
      <img src={avatarUrl} alt="Imagen del usuario" />
    ) : (
      <FaCircleUser color={color ?? theme.colors.overlay} />
    )}
  </Container>
);

export default UserImg;

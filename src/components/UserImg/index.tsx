import React from 'react';
import { FaCircleUser } from 'react-icons/fa6';

import { Container } from './styles';
import theme from '../../styles/theme';

interface IUserImgProps {
  avatarUrl: string | null;
  alt: string;
  size: number;
  sizeMobile?: number;
  color?: string;
  borderRadiusNone?: boolean;
}

const UserImg: React.FC<IUserImgProps> = ({
  avatarUrl,
  alt,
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
      <img src={avatarUrl} alt={alt} />
    ) : (
      <FaCircleUser color={color ?? theme.colors.overlay} />
    )}
  </Container>
);

export default UserImg;

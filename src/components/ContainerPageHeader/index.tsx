import React, { type HTMLAttributes } from 'react';

import Header from '../Header';

import { Container } from './styles';

interface IContainerPageHeaderProps
  extends HTMLAttributes<HTMLHeadingElement> {}

const ContainerPageHeader: React.FC<IContainerPageHeaderProps> = ({
  children,
  ...rest
}) => (
  <Container {...rest}>
    <Header />
    {children}
  </Container>
);

export default ContainerPageHeader;

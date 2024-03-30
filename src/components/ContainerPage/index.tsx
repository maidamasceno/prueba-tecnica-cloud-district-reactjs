import React, { type HTMLAttributes } from 'react';

import Header from '../Header';

import { Container } from './styles';

interface IContainerPageProps extends HTMLAttributes<HTMLHeadingElement> {}

const ContainerPage: React.FC<IContainerPageProps> = ({
  children,
  ...rest
}) => (
  <Container {...rest}>
    <Header />
    {children}
  </Container>
);

export default ContainerPage;

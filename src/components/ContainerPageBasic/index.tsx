import React, { type HTMLAttributes } from 'react';

import { Container, Content } from './styles';

interface IContainerPageBasicProps extends HTMLAttributes<HTMLHeadingElement> {}

const ContainerPageBasic: React.FC<IContainerPageBasicProps> = ({
  children,
  ...rest
}) => (
  <Container {...rest}>
    <Content>{children}</Content>
  </Container>
);

export default ContainerPageBasic;

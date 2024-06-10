import React, {
  type InputHTMLAttributes,
  useState,
  useCallback,
  type LegacyRef,
} from 'react';

import { Container, Title, ContentInput, Error } from './styles';

interface IInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  innerRef: LegacyRef<HTMLInputElement>;
}

const Input: React.FC<IInputProps> = ({ label, error, innerRef, ...rest }) => {
  const [isFocused, setIsFocused] = useState(false);

  const handleInputFocus = useCallback(() => {
    setIsFocused(true);
  }, []);

  const handleInputBlur = useCallback(() => {
    setIsFocused(false);
  }, []);

  return (
    <Container>
      <Title>{label}</Title>

      <ContentInput $isFocused={isFocused} $isError={!!error}>
        <input
          {...rest}
          ref={innerRef}
          onFocus={handleInputFocus}
          onBlur={handleInputBlur}
        />
      </ContentInput>

      {error && <Error>* {error}</Error>}
    </Container>
  );
};

export default Input;

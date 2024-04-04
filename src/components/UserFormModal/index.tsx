import React, { useCallback, useState } from 'react';
import { FaX } from 'react-icons/fa6';
import { useForm } from 'react-hook-form';

import Title from '../Title';
import IconButton from '../IconButton';
import Button from '../Button';
import UserImg from '../UserImg';
import Input from '../Input';

import { type IUserProps } from '../../common/interfaces/user';
import { validateUrl } from '../../utils/validateUrl';

import {
  Container,
  Content,
  ContentHeader,
  Form,
  UserContent,
  UserData,
} from './styles';

interface IUserCreateModalProps {
  title: string;
  handleOpenModal: () => void;
  handleSubmitForm: (user: IFormData) => void;
  defaultValues?: IFormData;
}

export type IFormData = Omit<IUserProps, 'id'>;

const UserFormModal: React.FC<IUserCreateModalProps> = ({
  title,
  handleOpenModal,
  handleSubmitForm,
  defaultValues,
}) => {
  const [avatarUrl, setAvatarUrl] = useState(
    defaultValues ? defaultValues.avatar : '',
  );
  const { handleSubmit, register, formState } = useForm<IFormData>({
    mode: 'onChange',
    defaultValues: defaultValues ?? {
      email: '',
      first_name: '',
      last_name: '',
      avatar: '',
    },
  });

  const registerWithInnerRef = useCallback(
    (...args: Parameters<typeof register>) => {
      const { ref: innerRef, ...registerResult } = register(...args);
      return { innerRef, ...registerResult };
    },
    [register],
  );

  const handleAvatarUrlIsValid = useCallback(
    async (url: string): Promise<undefined | string> => {
      if (url) {
        if (await validateUrl(url)) {
          setAvatarUrl(url);
        } else {
          setAvatarUrl('');
          return 'Ingrese una URL válida.';
        }
      }
    },
    [],
  );

  return (
    <Container onClick={handleOpenModal}>
      <Content
        onClick={event => {
          event.stopPropagation();
        }}
      >
        <ContentHeader>
          <Title title={title} />

          <IconButton icon={FaX} onClick={handleOpenModal} />
        </ContentHeader>

        <UserContent>
          <UserImg avatarUrl={avatarUrl} alt="Imagen del usuario" size={160} />

          <Form onSubmit={handleSubmit(handleSubmitForm)}>
            <UserData>
              <Input
                label="Avatar URL:"
                placeholder="https://ejemplo.jpg"
                error={formState.errors.avatar?.message}
                {...registerWithInnerRef('avatar', {
                  validate: {
                    avatarUrlIsValid: async value =>
                      await handleAvatarUrlIsValid(value),
                  },
                })}
              />

              <Input
                label="Nombre:"
                placeholder="Primer nombre"
                error={formState.errors.first_name?.message}
                {...registerWithInnerRef('first_name', {
                  required: 'Campo obligatorio.',
                })}
              />
              <Input
                label="Apellido:"
                placeholder="Último nombre"
                error={formState.errors.last_name?.message}
                {...registerWithInnerRef('last_name', {
                  required: 'Campo obligatorio.',
                })}
              />
              <Input
                label="Email:"
                placeholder="ejemplo@ejemplo.com"
                error={formState.errors.email?.message}
                {...registerWithInnerRef('email', {
                  required: 'Campo obligatorio.',
                  pattern: {
                    value: /\S+@\S+\.\S+/,
                    message: 'Ingrese un correo electrónico válido.',
                  },
                })}
              />
            </UserData>

            <Button type="submit">Guardar</Button>
          </Form>
        </UserContent>
      </Content>
    </Container>
  );
};

export default UserFormModal;

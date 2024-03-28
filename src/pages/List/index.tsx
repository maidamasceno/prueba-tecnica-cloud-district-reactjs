import React, { useEffect, useState } from 'react';

import api from '../../services/api';
import Header from '../../components/Header/index';
import UserCard from '../../components/UserCard';
import Pagination from '../../components/Pagination';

import { Container, Content, Title, UserList } from './styles';

interface IUserProps {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

const List: React.FC = () => {
  const recordsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [users, setUsers] = useState<IUserProps[]>([]);

  useEffect(() => {
    api
      .get('users', {
        params: {
          page: currentPage,
          per_page: recordsPerPage,
        },
      })
      .then(response => {
        const data = response.data;
        setCurrentPage(data.page);
        setTotalPages(data.total_pages);
        setUsers(data.data);
      })
      .catch(error => {
        console.log(error);
      });
  }, [currentPage]);

  return (
    <Container>
      <Header />

      <Content>
        <Title>
          Listado de usuarios <span>Reqres</span>
        </Title>

        <UserList>
          {users.map(user => (
            <li key={user.id}>
              <UserCard
                avatar={user.avatar}
                name={`${user.first_name} ${user.last_name}`}
                email={user.email}
              />
            </li>
          ))}
        </UserList>

        <Pagination
          totalPages={totalPages}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </Content>
    </Container>
  );
};

export default List;

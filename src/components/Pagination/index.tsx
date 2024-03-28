import React from 'react';
import { FaAngleLeft, FaAngleRight } from 'react-icons/fa6';

import { Container, Content, PrevAndNextPage, PageItem } from './styles';

interface IPaginationProps {
  totalPages: number;
  currentPage: number;
  setCurrentPage: (currentPage: number) => void;
}

const Pagination: React.FC<IPaginationProps> = ({
  totalPages,
  currentPage,
  setCurrentPage,
}: IPaginationProps) => {
  const pageNumbers = Array.from(Array(totalPages).keys(), value => value + 1);

  const handleGoToPrevPage = (): void => {
    if (currentPage !== 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handleGoToNextPage = (): void => {
    if (currentPage !== totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  return (
    <Container>
      <Content>
        {totalPages > 1 && (
          <PrevAndNextPage onClick={handleGoToPrevPage}>
            <FaAngleLeft size={16} />
          </PrevAndNextPage>
        )}

        {pageNumbers.map(pageNumber => (
          <PageItem
            key={pageNumber}
            $pageActive={currentPage === pageNumber}
            onClick={() => {
              console.log(pageNumber);
              setCurrentPage(pageNumber);
            }}
          >
            {pageNumber}
          </PageItem>
        ))}

        {totalPages > 1 && (
          <PrevAndNextPage onClick={handleGoToNextPage}>
            <FaAngleRight size={16} />
          </PrevAndNextPage>
        )}
      </Content>
    </Container>
  );
};

export default Pagination;

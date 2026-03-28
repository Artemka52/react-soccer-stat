import React from 'react';
import '../css/Pagination.css';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const maxVisible = 5;


  const firstPage = 1;
  const lastPage = totalPages;

  let startPage = Math.max(2, currentPage - Math.floor(maxVisible / 2));
  let endPage = startPage + maxVisible - 1;

  if (endPage >= totalPages) {
    endPage = totalPages - 1;
    startPage = Math.max(2, endPage - maxVisible + 1);
  }

  const pages = [];

  // Первая страница
  pages.push(firstPage);

  // Многоточие после первой, если нужно
  if (startPage > 2) {
    pages.push('...');
  }

  // Центральный блок
  for (let i = startPage; i <= endPage; i++) {
    if (i !== firstPage && i !== lastPage) {
      pages.push(i);
    }
  }

  // Многоточие перед последней, если нужно
  if (endPage < totalPages - 1) {
    pages.push('...');
  }

  // Последняя страница
  if (totalPages > 1) {
    pages.push(lastPage);
  }


  const renderItem = (item, idx) => {
    if (item === '...') {
      return (
        <span key={`dots-${idx}`} className="pagination-dots">
          ...
        </span>
      );
    }
    return (
      <button
        key={item}
        onClick={() => onPageChange(item)}
        className={`pagination-button ${item === currentPage ? 'active' : ''}`}
      >
        {item}
      </button>
    );
  };


  return (
    <div className="pagination">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="pagination-button"
      >
        &lt;
      </button>
      {pages.map(renderItem)}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="pagination-button"
      >
        &gt;
      </button>
    </div>
  );
};

export default Pagination;
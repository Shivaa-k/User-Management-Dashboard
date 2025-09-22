import React from 'react';

const Pagination = ({
  currentPage,
  totalPages,
  usersPerPage,
  totalUsers,
  onPageChange,
  onUsersPerPageChange
}) => {
  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  const getVisiblePages = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(totalPages, start + maxVisible - 1);

    if (end - start < maxVisible - 1) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  return (
    <div className="pagination">
      <div className="pagination-info">
        Showing {((currentPage - 1) * usersPerPage) + 1} to{' '}
        {Math.min(currentPage * usersPerPage, totalUsers)} of {totalUsers} users
      </div>

      <div className="pagination-controls">
        <button
          onClick={() => handlePageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="btn btn-secondary"
        >
          Previous
        </button>

        {getVisiblePages().map(page => (
          <button
            key={page}
            onClick={() => handlePageChange(page)}
            className={`btn ${currentPage === page ? 'btn-primary' : 'btn-secondary'}`}
          >
            {page}
          </button>
        ))}

        <button
          onClick={() => handlePageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="btn btn-secondary"
        >
          Next
        </button>
      </div>

      <div className="per-page-controls">
        <label>Show:</label>
        <select
          value={usersPerPage}
          onChange={(e) => {
            onUsersPerPageChange(Number(e.target.value));
            onPageChange(1);
          }}
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
        <span>per page</span>
      </div>
    </div>
  );
};

export default Pagination;
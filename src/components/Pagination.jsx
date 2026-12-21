import { Button } from './Button';

export const Pagination = ({ currentPage, totalPages, onPageChange }) => (
  <div className="row">
    <Button disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>
      Назад
    </Button>
    {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
      <Button
        key={page}
        variant={currentPage === page ? 'primary' : 'secondary'}
        onClick={() => onPageChange(page)}
      >
        {page}
      </Button>
    ))}
    <Button disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>
      Вперед
    </Button>
  </div>
);
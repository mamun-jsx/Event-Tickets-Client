"use client";

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (newPage: number) => void;
}

// Reusable DaisyUI pagination component
const Pagination = ({ page, totalPages, onPageChange }: PaginationProps) => {
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <span className="text-xs font-medium text-ink/65">
        Page {page} of {totalPages}
      </span>

      <div className="join">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          className="btn btn-sm join-item border-brand-accent bg-white text-ink hover:bg-brand-soft disabled:opacity-40"
        >
          «
        </button>

        {pages.map((pageNumber) => (
          <button
            key={pageNumber}
            type="button"
            onClick={() => onPageChange(pageNumber)}
            className={`btn btn-sm join-item border-brand-accent ${
              pageNumber === page
                ? "bg-brand-primary text-white hover:bg-brand-secondary"
                : "bg-white text-ink hover:bg-brand-soft"
            }`}
          >
            {pageNumber}
          </button>
        ))}

        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          className="btn btn-sm join-item border-brand-accent bg-white text-ink hover:bg-brand-soft disabled:opacity-40"
        >
          »
        </button>
      </div>
    </div>
  );
};

export default Pagination;

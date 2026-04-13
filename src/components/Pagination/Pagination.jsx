import styles from "../../pages/Todos.module.css";

export default function Pagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null;

  const getPages = () => {
    const pages = [];

    const start = Math.max(1, page - 2);
    const end = Math.min(totalPages, page + 2);

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pages = getPages();

  return (
    <div className={styles.pagination}>
      {/* First */}
      <button
        className={styles.pageBtn}
        disabled={page === 1}
        onClick={() => setPage(1)}
      >
        {"<<"}
      </button>

      {/* Prev */}
      <button
        className={styles.pageBtn}
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        ← Prev
      </button>

      {/* Show start ellipsis */}
      {pages[0] > 1 && (
        <>
          <button className={styles.pageNum} onClick={() => setPage(1)}>
            1
          </button>
          {pages[0] > 2 && <span className={styles.ellipsis}>...</span>}
        </>
      )}

      {/* Page Numbers */}
      <div className={styles.pageNumbers}>
        {pages.map((p) => (
          <button
            key={p}
            className={`${styles.pageNum} ${
              p === page ? styles.pageNumActive : ""
            }`}
            onClick={() => setPage(p)}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Show end ellipsis */}
      {pages[pages.length - 1] < totalPages && (
        <>
          {pages[pages.length - 1] < totalPages - 1 && (
            <span className={styles.ellipsis}>...</span>
          )}
          <button
            className={styles.pageNum}
            onClick={() => setPage(totalPages)}
          >
            {totalPages}
          </button>
        </>
      )}

      {/* Next */}
      <button
        className={styles.pageBtn}
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
      >
        Next →
      </button>

      {/* Last */}
      <button
        className={styles.pageBtn}
        disabled={page === totalPages}
        onClick={() => setPage(totalPages)}
      >
        {">>"}
      </button>

      {/* Page Info */}
      <div className={styles.pageInfo}>
        Page {page} of {totalPages}
      </div>
    </div>
  );
}

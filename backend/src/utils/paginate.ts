export type PaginatedResult<T> = {
  data: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

/**
 * Retorna um subconjunto paginado de uma lista em memória.
 *
 * Exemplo de uso:
 *   const result = paginate(products, 2, 10)
 */
export function paginate<T>(
  items: T[],
  page: number,
  limit: number
): PaginatedResult<T> {
  const safeLimit =
    Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 10;
  const safePage = Number.isFinite(page) && page > 0 ? Math.floor(page) : 1;

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const currentPage = Math.min(safePage, totalPages);

  const start = (currentPage - 1) * safeLimit;
  const end = start + safeLimit;
  const data = items.slice(start, end);

  return {
    data,
    page: currentPage,
    limit: safeLimit,
    total,
    totalPages,
  };
}

type PaginationProps = {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
};

/**
 * Componente de paginação simples baseado em estado externo.
 *
 * Exemplo de uso:
 *   const [page, setPage] = useState(1)
 *   <Pagination page={page} totalPages={10} onChange={setPage} />
 */
export function Pagination({ page, totalPages, onChange }: PaginationProps) {
  const canPrev = page > 1;
  const canNext = page < totalPages;

  return (
    <div className="mt-4 flex items-center gap-3">
      <button
        className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        disabled={!canPrev}
        onClick={() => canPrev && onChange(page - 1)}
      >
        Anterior
      </button>
      <span className="select-none rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200">
        Página <strong>{page}</strong> de <strong>{totalPages}</strong>
      </span>
      <button
        className="inline-flex items-center justify-center rounded-md border border-slate-300 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        disabled={!canNext}
        onClick={() => canNext && onChange(page + 1)}
      >
        Próxima
      </button>
    </div>
  );
}

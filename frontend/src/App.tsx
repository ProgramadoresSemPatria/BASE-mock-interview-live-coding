export function App() {
  return (
    <div className="min-h-screen bg-white text-slate-900 dark:bg-slate-900 dark:text-slate-100">
      <div className="mx-auto max-w-5xl p-6">
        <h1 className="text-2xl font-semibold">
          Live Coding - Listagem de Produtos
        </h1>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Back-end em <strong>http://localhost:3000</strong>. Implemente a rota
          de produtos paginados e integre aqui.
        </p>

        <div className="mt-6 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800">
          <p>Listagem de produtos aparecerá aqui.</p>
        </div>
      </div>
    </div>
  );
}

import type { ReactNode } from "react";

interface DataTableProps {
  columns: string[];
  rows?: Array<Record<string, ReactNode>>;
  emptyText?: string;
}

export function DataTable({
  columns,
  rows = [],
  emptyText = "No records yet.",
}: DataTableProps) {
  const hasRows = rows.length > 0;

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
      <table className="w-full min-w-full divide-y divide-slate-100 text-left text-sm text-slate-600">
        <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
          <tr>
            {columns.map((column) => (
              <th key={column} className="px-4 py-3">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {hasRows ? (
            rows.map((row, rowIndex) => (
              <tr key={`row-${rowIndex}`} className="border-t border-slate-100">
                {columns.map((column) => (
                  <td key={`${rowIndex}-${column}`} className="px-4 py-3">
                    {row[column] ?? "—"}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td className="px-4 py-6 text-center text-sm text-slate-400" colSpan={columns.length}>
                {emptyText}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}


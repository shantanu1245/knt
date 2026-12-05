"use client";

import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useMemo, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/form-controls";

export function AdminPageHeader({ title, description, action }: { title: string; description?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-serif text-[clamp(2.25rem,4vw,3rem)] leading-none text-forest">{title}</h1>
        {description ? <p className="mt-2 max-w-2xl text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {action ? <div className="flex flex-wrap gap-2">{action}</div> : null}
    </div>
  );
}

export function StatCard({ label, value, note, icon }: { label: string; value: string; note?: string; icon?: ReactNode }) {
  return (
    <div className="rounded-xl bg-white p-5">
      <div className="flex items-center justify-between text-muted-foreground">
        <p className="text-xs font-semibold tracking-wide uppercase">{label}</p>
        {icon}
      </div>
      <p className="mt-3 font-serif text-4xl text-forest tabular-nums">{value}</p>
      {note ? <p className="mt-1 text-xs text-muted-foreground">{note}</p> : null}
    </div>
  );
}

export function Panel({ title, action, children, className }: { title?: string; action?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-xl bg-white p-5 lg:p-6", className)}>
      {title ? (
        <div className="mb-4 flex items-center justify-between gap-3">
          <h2 className="font-serif text-2xl text-forest">{title}</h2>
          {action}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export interface Column<T> {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
  className?: string;
}

interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string;
  searchText?: (row: T) => string;
  searchLabel?: string;
  pageSize?: number;
  toolbar?: ReactNode;
  emptyMessage?: string;
  caption: string;
}

/** Searchable, sortable, paginated table for the admin preview. */
export function DataTable<T>({
  rows,
  columns,
  rowKey,
  searchText,
  searchLabel = "Search",
  pageSize = 10,
  toolbar,
  emptyMessage = "No records match.",
  caption,
}: DataTableProps<T>) {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<{ key: string; dir: 1 | -1 } | null>(null);
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = q && searchText ? rows.filter((row) => searchText(row).toLowerCase().includes(q)) : rows;
    const column = sort ? columns.find((c) => c.key === sort.key) : undefined;
    if (sort && column?.sortValue) {
      const value = column.sortValue;
      list = [...list].sort((a, b) => {
        const va = value(a);
        const vb = value(b);
        return (va > vb ? 1 : va < vb ? -1 : 0) * sort.dir;
      });
    }
    return list;
  }, [rows, query, searchText, sort, columns]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages - 1);
  const visible = filtered.slice(current * pageSize, current * pageSize + pageSize);

  return (
    <div className="rounded-xl bg-white">
      <div className="flex flex-wrap items-center gap-3 border-b border-border p-4">
        {searchText ? (
          <label className="relative min-w-56 flex-1 sm:max-w-xs">
            <span className="sr-only">{searchLabel}</span>
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(0);
              }}
              placeholder={searchLabel}
              className="h-10 pl-9"
            />
          </label>
        ) : null}
        {toolbar}
        <p className="ml-auto text-xs text-muted-foreground" aria-live="polite">
          {filtered.length} record{filtered.length === 1 ? "" : "s"}
        </p>
      </div>
      <div className="overflow-x-auto" data-lenis-prevent>
        <table className="w-full min-w-[640px] text-left text-sm">
          <caption className="sr-only">{caption}</caption>
          <thead className="text-xs text-muted-foreground">
            <tr className="border-b border-border">
              {columns.map((column) => {
                const active = sort?.key === column.key;
                return (
                  <th key={column.key} scope="col" className={cn("px-4 py-3 font-semibold", column.className)} aria-sort={active ? (sort.dir === 1 ? "ascending" : "descending") : undefined}>
                    {column.sortValue ? (
                      <button
                        type="button"
                        className="inline-flex items-center gap-1 hover:text-forest"
                        onClick={() => setSort((s) => (s?.key === column.key ? { key: column.key, dir: s.dir === 1 ? -1 : 1 } : { key: column.key, dir: 1 }))}
                      >
                        {column.header}
                        {active ? sort.dir === 1 ? <ArrowUp className="size-3" /> : <ArrowDown className="size-3" /> : null}
                      </button>
                    ) : (
                      column.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {visible.length === 0 ? (
              <tr>
                <td colSpan={columns.length} className="px-4 py-12 text-center text-muted-foreground">
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              visible.map((row) => (
                <tr key={rowKey(row)} className="transition hover:bg-ivory/60">
                  {columns.map((column) => (
                    <td key={column.key} className={cn("px-4 py-3 align-middle", column.className)}>
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {pages > 1 ? (
        <div className="flex items-center justify-end gap-2 border-t border-border p-3 text-xs">
          <span className="text-muted-foreground">
            Page {current + 1} of {pages}
          </span>
          <button type="button" disabled={current === 0} onClick={() => setPage(current - 1)} className="grid size-8 place-items-center rounded-md hover:bg-ivory disabled:opacity-40" aria-label="Previous page">
            <ChevronLeft className="size-4" />
          </button>
          <button type="button" disabled={current >= pages - 1} onClick={() => setPage(current + 1)} className="grid size-8 place-items-center rounded-md hover:bg-ivory disabled:opacity-40" aria-label="Next page">
            <ChevronRight className="size-4" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

export function FilterSelect<V extends string>({ label, value, onChange, options }: { label: string; value: V; onChange: (v: V) => void; options: { value: V; label: string }[] }) {
  return (
    <label className="text-xs">
      <span className="sr-only">{label}</span>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as V)}
        className="h-10 rounded-md border border-border bg-white px-3 text-sm"
        aria-label={label}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}

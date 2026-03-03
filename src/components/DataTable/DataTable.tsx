import React, { useState, useMemo } from "react";
import type { ColumnDef, DataTableProps, SortDirection } from "./types";

function SortIcon({ direction }: { direction: SortDirection }) {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      style={{ flexShrink: 0, opacity: direction ? 1 : 0.4 }}
      aria-hidden="true"
    >
      {direction === "asc" ? (
        <path d="M12 4l-8 8h16L12 4z" />
      ) : direction === "desc" ? (
        <path d="M12 20l8-8H4l8 8z" />
      ) : (
        <>
          <path d="M12 4l-5 5h10L12 4z" />
          <path d="M12 20l5-5H7l5 5z" />
        </>
      )}
    </svg>
  );
}

export function DataTable<T extends Record<string, unknown>>({
  data,
  columns,
  pageSize = 10,
  defaultSortKey,
  defaultSortDirection = "asc",
  emptyMessage = "No data available.",
  loading = false,
  rowKey,
}: DataTableProps<T>) {
  const [sortKey, setSortKey] = useState<(keyof T & string) | null>(defaultSortKey ?? null);
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">(defaultSortDirection);
  const [currentPage, setCurrentPage] = useState(1);

  const sortedData = useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av === bv) return 0;
      const cmp = av! < bv! ? -1 : 1;
      return sortDirection === "asc" ? cmp : -cmp;
    });
  }, [data, sortKey, sortDirection]);

  const totalPages = Math.max(1, Math.ceil(sortedData.length / pageSize));
  const paginatedData = sortedData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const handleSort = (key: keyof T & string) => {
    if (sortKey === key) {
      setSortDirection((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
    setCurrentPage(1);
  };

  const tableStyle: React.CSSProperties = {
    fontFamily: "var(--ax-font-sans)",
    width: "100%",
    overflow: "auto",
    display: "block",
    fontSize: "14px",
  };

  const thStyle = (col: ColumnDef<T>): React.CSSProperties => ({
    padding: "10px 14px",
    textAlign: col.align ?? "left",
    fontWeight: 600,
    fontSize: "12px",
    color: "var(--ax-color-text-muted)",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    borderBottom: "2px solid var(--ax-color-border)",
    backgroundColor: "var(--ax-color-bg-subtle)",
    whiteSpace: "nowrap",
    width: col.width ?? "auto",
    cursor: col.sortable ? "pointer" : "default",
    userSelect: "none",
  });

  const tdStyle = (col: ColumnDef<T>): React.CSSProperties => ({
    padding: "12px 14px",
    textAlign: col.align ?? "left",
    color: "var(--ax-color-text)",
    borderBottom: "1px solid var(--ax-color-border)",
    verticalAlign: "middle",
  });

  const paginationStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 4px 0",
    fontSize: "13px",
    color: "var(--ax-color-text-muted)",
  };

  const pageButtonStyle = (active: boolean): React.CSSProperties => ({
    padding: "4px 10px",
    border: "1px solid",
    borderColor: active ? "var(--ax-color-primary)" : "var(--ax-color-border)",
    borderRadius: "var(--ax-radius-sm)",
    background: active ? "var(--ax-color-primary)" : "transparent",
    color: active ? "var(--ax-color-primary-fg)" : "var(--ax-color-text)",
    cursor: "pointer",
    fontFamily: "var(--ax-font-sans)",
    fontSize: "13px",
  });

  return (
    <div style={tableStyle}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", minWidth: "400px" }}
        role="grid"
        aria-rowcount={data.length}
        aria-colcount={columns.length}
      >
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                style={thStyle(col)}
                onClick={col.sortable ? () => handleSort(col.key) : undefined}
                aria-sort={
                  col.sortable
                    ? sortKey === col.key
                      ? sortDirection === "asc"
                        ? "ascending"
                        : "descending"
                      : "none"
                    : undefined
                }
              >
                <span style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
                  {col.header}
                  {col.sortable && (
                    <SortIcon
                      direction={sortKey === col.key ? sortDirection : null}
                    />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td
                colSpan={columns.length}
                style={{ ...tdStyle(columns[0]!), textAlign: "center", color: "var(--ax-color-text-muted)", padding: "32px" }}
              >
                Loading...
              </td>
            </tr>
          ) : paginatedData.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                style={{ ...tdStyle(columns[0]!), textAlign: "center", color: "var(--ax-color-text-muted)", padding: "32px" }}
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            paginatedData.map((row, rowIndex) => {
              const key = rowKey ? String(row[rowKey]) : rowIndex;
              return (
                <tr
                  key={key}
                  aria-rowindex={rowIndex + 1 + (currentPage - 1) * pageSize}
                  style={{
                    backgroundColor: rowIndex % 2 === 0 ? "transparent" : "var(--ax-color-bg-subtle)",
                  }}
                >
                  {columns.map((col) => (
                    <td key={col.key} style={tdStyle(col)}>
                      {col.render
                        ? col.render(row[col.key], row)
                        : String(row[col.key] ?? "")}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div style={paginationStyle}>
          <span>
            Page {currentPage} of {totalPages} ({data.length} rows)
          </span>
          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <button
              style={pageButtonStyle(false)}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              aria-label="Previous page"
            >
              ‹ Prev
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const page = Math.max(1, Math.min(currentPage - 2, totalPages - 4)) + i;
              return page <= totalPages ? (
                <button
                  key={page}
                  style={pageButtonStyle(page === currentPage)}
                  onClick={() => setCurrentPage(page)}
                  aria-label={`Page ${page}`}
                  aria-current={page === currentPage ? "page" : undefined}
                >
                  {page}
                </button>
              ) : null;
            })}
            <button
              style={pageButtonStyle(false)}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              aria-label="Next page"
            >
              Next ›
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

DataTable.displayName = "DataTable";

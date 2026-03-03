import type { ReactNode } from "react";

export type SortDirection = "asc" | "desc" | null;

export interface ColumnDef<T> {
  key: keyof T & string;
  header: ReactNode;
  render?: (value: T[keyof T], row: T) => ReactNode;
  sortable?: boolean;
  width?: string | number;
  align?: "left" | "center" | "right";
}

export interface DataTableProps<T extends Record<string, unknown>> {
  data: T[];
  columns: ColumnDef<T>[];
  pageSize?: number;
  defaultSortKey?: keyof T & string;
  defaultSortDirection?: "asc" | "desc";
  emptyMessage?: ReactNode;
  loading?: boolean;
  rowKey?: keyof T & string;
}

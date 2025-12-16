import '@tanstack/react-table';

declare module '@tanstack/react-table' {
  interface ColumnMeta<TData extends unknown, TValue> {
    isColumnDraggable?: boolean;
  }

  interface TableMeta<TData extends unknown> {
    handleDeleteRow?: (row: TData) => void;
    handleMultipleDelete?: (rows: TData[]) => void;
  }
}

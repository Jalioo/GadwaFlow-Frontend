'use client';

import React, { useCallback, useState } from 'react';
import dynamic from 'next/dynamic';
import { useTable } from '@hooks/use-table';
import { useColumn } from '@hooks/use-column';
import { Button } from 'rizzui';
import ControlledTable from '@/app/shared/controlled-table/index';
import { getColumns } from '@/app/shared/payment-request/payment-request-list/columns';
import { useTranslation } from '@/app/i18n/client';
import { paymentRequestsService } from '@/services/payment-requests.service';
import toast from 'react-hot-toast';
const FilterElement = dynamic(
  () => import('@/app/shared/payment-request/payment-request-list/filter-element'),
  { ssr: false }
);
const TableFooter = dynamic(() => import('@/app/shared/table-footer'), {
  ssr: false,
});

const filterState = {
  totalAmount: ['', ''],
  createdAt: [null, null],
  dueDate: [null, null],
  status: '',
};

export default function PaymentRequestTable({ data = [], lang, isLoading: externalLoading, onPaymentRequestDeleted }: { data: any[], lang?: string, isLoading?: boolean, onPaymentRequestDeleted?: () => void }) {
  const [pageSize, setPageSize] = useState(20);
  const { t } = useTranslation(lang!, 'common');

  const onHeaderCellClick = (value: string) => ({
    onClick: () => {
      handleSort(value);
    },
  });

  const onDeleteItem = useCallback(async (id: string) => {
    try {
      await paymentRequestsService.delete(Number(id));
      handleDelete(id);
      toast.success('Payment request deleted successfully');
      
      // Refresh the data
      if (onPaymentRequestDeleted) {
        onPaymentRequestDeleted();
      }
    } catch (error: any) {
      console.error('Failed to delete payment request:', error);
      toast.error(error?.message || 'Failed to delete payment request');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onPaymentRequestDeleted]);

  const {
    isLoading,
    isFiltered,
    tableData,
    currentPage,
    totalItems,
    handlePaginate,
    filters,
    updateFilter,
    searchTerm,
    handleSearch,
    sortConfig,
    handleSort,
    selectedRowKeys,
    setSelectedRowKeys,
    handleRowSelect,
    handleSelectAll,
    handleDelete,
    handleReset,
  } = useTable(data, pageSize, filterState);

  // Apply custom filtering on the search-filtered data
  const filteredData = React.useMemo(() => {
    let result = tableData;

    // Amount filter
    if (filters.totalAmount[0] || filters.totalAmount[1]) {
      result = result.filter((paymentRequest: any) => {
        const amount = parseFloat(paymentRequest.totalAmount);
        const minAmount = filters.totalAmount[0] ? parseFloat(filters.totalAmount[0]) : 0;
        const maxAmount = filters.totalAmount[1] ? parseFloat(filters.totalAmount[1]) : Infinity;
        return amount >= minAmount && amount <= maxAmount;
      });
    }

    // Created date filter
    if (filters.createdAt[0] || filters.createdAt[1]) {
      result = result.filter((paymentRequest: any) => {
        const createdDate = new Date(paymentRequest.createdAt);
        const startDate = filters.createdAt[0] ? new Date(filters.createdAt[0]) : null;
        const endDate = filters.createdAt[1] ? new Date(filters.createdAt[1]) : null;

        if (startDate && createdDate < startDate) return false;
        if (endDate && createdDate > endDate) return false;
        return true;
      });
    }

    // Due date filter
    if (filters.dueDate[0] || filters.dueDate[1]) {
      result = result.filter((paymentRequest: any) => {
        const dueDate = new Date(paymentRequest.dueDate);
        const startDate = filters.dueDate[0] ? new Date(filters.dueDate[0]) : null;
        const endDate = filters.dueDate[1] ? new Date(filters.dueDate[1]) : null;

        if (startDate && dueDate < startDate) return false;
        if (endDate && dueDate > endDate) return false;
        return true;
      });
    }

    // Status filter
    if (filters.status) {
      result = result.filter((paymentRequest: any) => paymentRequest.status === filters.status);
    }

    return result;
  }, [tableData, filters]);

  // Check if any custom filters are active
  const hasActiveFilters = React.useMemo(() => {
    return (
      isFiltered ||
      filters.totalAmount[0] !== '' ||
      filters.totalAmount[1] !== '' ||
      filters.createdAt[0] !== null ||
      filters.createdAt[1] !== null ||
      filters.dueDate[0] !== null ||
      filters.dueDate[1] !== null ||
      filters.status !== ''
    );
  }, [isFiltered, filters]);

  const columns = React.useMemo(
    () =>
      getColumns({
        data: filteredData,
        sortConfig,
        checkedItems: selectedRowKeys,
        onHeaderCellClick,
        onDeleteItem,
        onChecked: handleRowSelect,
        handleSelectAll,
      }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [
      filteredData,
      selectedRowKeys,
      onHeaderCellClick,
      sortConfig.key,
      sortConfig.direction,
      onDeleteItem,
      handleRowSelect,
      handleSelectAll,
    ]
  );

  const { visibleColumns, checkedColumns, setCheckedColumns } =
    useColumn(columns);

  return (
    <>
      <ControlledTable
        variant="modern"
        data={filteredData}
        isLoading={externalLoading || isLoading}
        showLoadingText={true}
        // @ts-ignore
        columns={visibleColumns}
        paginatorOptions={{
          pageSize,
          setPageSize,
          total: totalItems,
          current: currentPage,
          onChange: (page: number) => handlePaginate(page),
        }}
        filterOptions={{
          searchTerm,
          onSearchClear: () => {
            handleSearch('');
          },
          onSearchChange: (event) => {
            handleSearch(event.target.value);
          },
          hasSearched: isFiltered,
          columns,
          checkedColumns,
          setCheckedColumns,
          placeholder: t('text-search-payment-request'),
          t,
        }}
        filterElement={
          <FilterElement
            isFiltered={hasActiveFilters}
            filters={filters}
            updateFilter={updateFilter}
            handleReset={handleReset}
          />
        }
        tableFooter={
          <TableFooter
            checkedItems={selectedRowKeys}
            handleDelete={(ids: string[]) => {
              setSelectedRowKeys([]);
              handleDelete(ids);
            }}
          >
            <Button size="sm" className="dark:bg-gray-300 dark:text-gray-800">
              Re-send {selectedRowKeys.length}{' '}
              {selectedRowKeys.length > 1 ? 'Payment Requests' : 'Payment Request'}{' '}
            </Button>
          </TableFooter>
        }
        className="rounded-md border border-muted text-sm shadow-sm [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:h-60 [&_.rc-table-placeholder_.rc-table-expanded-row-fixed>div]:justify-center [&_.rc-table-row:last-child_td.rc-table-cell]:border-b-0 [&_thead.rc-table-thead]:border-t-0"
      />
    </>
  );
}

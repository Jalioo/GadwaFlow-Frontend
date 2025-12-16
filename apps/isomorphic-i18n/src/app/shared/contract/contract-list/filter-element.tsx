'use client';

import React from 'react';
import { PiTrashDuotone } from 'react-icons/pi';
import DateFiled from '@/app/shared/controlled-table/date-field';
import PriceField from '@/app/shared/controlled-table/price-field';
import StatusField from '@/app/shared/controlled-table/status-field';
import { Button } from 'rizzui';
import { getDateRangeStateValues } from '@utils/get-formatted-date';
import { useMedia } from '@hooks/use-media';
// import {
//   getStatusBadge,
//   statusOptions,
// } from '@/app/shared/contract/form-utils';
import {ContractSTATUSES} from "@/types";
import {getStatusBadge} from "@/app/shared/invoice/invoice-list/columns";

type FilterElementProps = {
  isFiltered: boolean;
  filters: { [key: string]: any };
  updateFilter: (columnId: string, filterValue: string | any[]) => void;
  handleReset: () => void;
};

export default function FilterElement({
  isFiltered,
  filters,
  updateFilter,
  handleReset,
}: FilterElementProps) {
  const isMediumScreen = useMedia('(max-width: 1860px)', false);
  return (
    <>
      <PriceField
        value={filters['totalAmount']}
        onChange={(data) => updateFilter('totalAmount', data)}
      />
      {/* <DateFiled
        className="w-full"
        selected={getDateRangeStateValues(filters['createdAt'][0])}
        startDate={getDateRangeStateValues(filters['createdAt'][0])}
        endDate={getDateRangeStateValues(filters['createdAt'][1])}
        onChange={(date: any) => {
          updateFilter('createdAt', date);
        }}
        placeholderText="Select created date"
        {...(isMediumScreen && {
          inputProps: {
            label: 'Created Date',
            labelClassName: 'font-medium text-gray-700',
          },
        })}
      /> */}
      <DateFiled
        className="w-full"
        selected={getDateRangeStateValues(filters['endDate'][0])}
        startDate={getDateRangeStateValues(filters['endDate'][0])}
        endDate={getDateRangeStateValues(filters['endDate'][1])}
        onChange={(date: any) => {
          updateFilter('endDate', date);
        }}
        placeholderText="Select end date"
        {...(isMediumScreen && {
          inputProps: {
            label: 'End Date',
            labelClassName: 'font-medium text-gray-700',
          },
        })}
      />
      <StatusField
        options={ContractSTATUSES}
        value={filters['status']}
        onChange={(value: string) => {
          updateFilter('status', value);
        }}
        getOptionValue={(option: { value: any }) => option.value}
        getOptionDisplayValue={(option: { label: any }) =>
          getStatusBadge(option.label as string)
        }
        displayValue={(selected: string) => getStatusBadge(selected[0].toUpperCase() + selected.slice(1))}
        dropdownClassName="!z-10 h-auto"
        className={'w-auto'}
        {...(isMediumScreen && {
          label: 'Status',
          labelClassName: 'font-medium text-gray-700',
        })}
      />
      {isFiltered ? (
        <Button
          size="sm"
          onClick={handleReset}
          className="h-8 bg-gray-200/70"
          variant="flat"
        >
          <PiTrashDuotone className="me-1.5 h-[17px] w-[17px]" /> Clear
        </Button>
      ) : null}
    </>
  );
}

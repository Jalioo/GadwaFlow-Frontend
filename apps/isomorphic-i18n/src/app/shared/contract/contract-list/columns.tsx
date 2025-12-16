'use client';

import Link from 'next/link';
import { routes } from '@/config/routes';
import { Text, Badge, Tooltip, Checkbox, ActionIcon } from 'rizzui';
import { HeaderCell } from '@/app/shared/table';
import EyeIcon from '@components/icons/eye';
import PencilIcon from '@components/icons/pencil';
import AvatarCard from '@ui/avatar-card';
import DateCell from '@ui/date-cell';
import DeletePopover from '@/app/shared/delete-popover';
import { Contract } from '@/services/contracts.service';
import ContractDetails from '@/app/shared/contract/contract-details';
import { getStatusBadge } from '@/app/shared/invoice/invoice-list/columns';



type Columns = {
  data: any[];
  sortConfig?: any;
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onHeaderCellClick: (value: string) => void;
  onChecked?: (id: string) => void;
  openDrawer?: (props: any) => void;
  printRef?: any;
};

export const getColumns = ({
  data,
  sortConfig,
  checkedItems,
  onDeleteItem,
  onHeaderCellClick,
  handleSelectAll,
  onChecked,
  openDrawer,
  printRef,
}: Columns) => [
  {
    title: (
      <div className="flex items-center gap-3 whitespace-nowrap ">
        <Checkbox
          title={'Select All'}
          onChange={handleSelectAll}
          checked={checkedItems.length === data.length}
          className="cursor-pointer"
        />
        <HeaderCell
          title="ID"
          sortable
          ascending={
            sortConfig?.direction === 'asc' && sortConfig?.key === 'id'
          }
        />
      </div>
    ),
    onHeaderCell: () => onHeaderCellClick('id'),
    dataIndex: 'checked',
    key: 'checked',
    width: 20,
    render: (_: any, row: Contract) => (
      <div className="inline-flex ps-2">
        <Checkbox
          className="cursor-pointer"
          checked={checkedItems.includes(row.id.toString())}
          {...(onChecked && { onChange: () => onChecked(row.id.toString()) })}
          label={`#${row.id}`}
        />
      </div>
    ),
  },
  {
    title: <HeaderCell title="client" />,
    dataIndex: 'client',
    key: 'client',
    width: 250,

    render: (_: string, row: Contract) => (
      <AvatarCard
        src={`https://isomorphic-furyroad.s3.amazonaws.com/public/avatars-blur/avatar-${(row.clientId % 14 + 1).toString().padStart(2, '0')}.webp`}
        name={row.client?.name || 'Unknown'}
        description={row.serial}
      />
    ),
  },
  {
    title: <HeaderCell title="Subject" />,
    dataIndex: 'subject',
    key: 'subject',
    width: 250,
    render: (value: string) =>
      <Text className="font-medium text-gray-700 dark:text-white">
        {value}
      </Text>
  },
  {
    title: (
      <HeaderCell
        title="Start Date"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'startDate'
        }
      />
    ),
    onHeaderCell: () => onHeaderCellClick('startDate'),
    dataIndex: 'startDate',
    key: 'startDate',
    width: 140,
    render: (value: Date) => <DateCell date={value} />,
  },
  {
    title: (
      <HeaderCell
        title="End Date"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'endDate'
        }
      />
    ),
    onHeaderCell: () => onHeaderCellClick('endDate'),
    dataIndex: 'endDate',
    key: 'endDate',
    width: 140,
    render: (value: Date) => <DateCell date={value} />,
  },
  {
    title: (
      <HeaderCell
        title="Amount"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'totalAmount'
        }
      />
    ),
    onHeaderCell: () => onHeaderCellClick('totalAmount'),
    dataIndex: 'totalAmount',
    key: 'totalAmount',
    width: 120,
    render: (value: string, row: Contract) => (
      <Text className="font-medium text-gray-700 ">
        {value + " " + row.currency}
      </Text>
    ),
  },
  {
    title: <HeaderCell title="Status" />,
    dataIndex: 'status',
    key: 'status',
    width: 60,
    render: (value: string) => getStatusBadge(value[0].toUpperCase() + value.slice(1)),
  },

  {
    title: <></>,
    dataIndex: 'action',
    key: 'action',
    width: 60,
    render: (_: string, row: any) => (
      <div className="flex items-center justify-end gap-3 pe-3">
        <Tooltip
          size="sm"
          content={'Edit Contract'}
          placement="top"
          color="invert"
        >
          <Link href={routes.contract.edit(row.id)}>
            <ActionIcon
              as="span"
              size="sm"
              variant="outline"
              className="hover:!border-gray-900 hover:text-gray-700"
            >
              <PencilIcon className="h-4 w-4" />
            </ActionIcon>
          </Link>
        </Tooltip>
        <Tooltip
          size="sm"
          content={'View Contract'}
          placement="top"
          color="invert"
        >
          <ActionIcon
            size="sm"
            variant="outline"
            className="hover:!border-gray-900 hover:text-gray-700 cursor-pointer"
            onClick={() => openDrawer?.({
              view: <ContractDetails contractId={row.id} printRef={printRef} />,
              placement: 'right',
              containerClassName: 'max-w-full xl:max-w-[60%] dark:bg-gray-50',
            })}
          >
            <EyeIcon className="h-4 w-4" />
          </ActionIcon>
        </Tooltip>
        <DeletePopover
          title={`Delete the contract`}
          description={`Are you sure you want to delete this #${row.id} contract?`}
          onDelete={() => onDeleteItem(row.id)}
        />
      </div>
    ),
  },
];

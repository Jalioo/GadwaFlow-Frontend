'use client';

import Link from 'next/link';
import { type Invoice } from '@/data/invoice-data';
import { routes } from '@/config/routes';
import { Text, Badge, Tooltip, Checkbox, ActionIcon } from 'rizzui';
import { HeaderCell } from '@/app/shared/table';
import EyeIcon from '@components/icons/eye';
import PencilIcon from '@components/icons/pencil';
import AvatarCard from '@ui/avatar-card';
import DateCell from '@ui/date-cell';
import DeletePopover from '@/app/shared/delete-popover';

export function getStatusBadge(status: string) {
  switch (status) {
    case "Draft":
      return (
        <div className="flex items-center">
          <Badge
            renderAsDot
            className="bg-orange-500 dark:bg-orange-400"
          />
          <Text className="ms-2 font-medium text-orange-600 dark:text-orange-300">
            {status}
          </Text>
        </div>
      );

    case "Sent":
      return (
        <div className="flex items-center">
          <Badge
            renderAsDot
            className="bg-blue-500 dark:bg-blue-400"
          />
          <Text className="ms-2 font-medium text-blue-600 dark:text-blue-300">
            {status}
          </Text>
        </div>
      );

    case "Partial":
      return (
        <div className="flex items-center">
          <Badge
            renderAsDot
            className="bg-yellow-500 dark:bg-yellow-400"
          />
          <Text className="ms-2 font-medium text-yellow-700 dark:text-yellow-300">
            {status}
          </Text>
        </div>
      );

    case "Paid":
      return (
        <div className="flex items-center">
          <Badge
            renderAsDot
            className="bg-green-500 dark:bg-green-400"
          />
          <Text className="ms-2 font-medium text-green-600 dark:text-green-300">
            {status}
          </Text>
        </div>
      );

    case "Overdue":
      return (
        <div className="flex items-center">
          <Badge
            renderAsDot
            className="bg-red-600 dark:bg-red-500"
          />
          <Text className="ms-2 font-medium text-red-700 dark:text-red-300">
            {status}
          </Text>
        </div>
      );

    case "Pending":
      return (
        <div className="flex items-center">
          <Badge
            renderAsDot
            className="bg-purple-500 dark:bg-purple-400"
          />
          <Text className="ms-2 font-medium text-purple-700 dark:text-purple-300">
            {status}
          </Text>
        </div>
      );

    case "Cancelled":
      return (
        <div className="flex items-center">
          <Badge
            renderAsDot
            className="bg-gray-400 dark:bg-gray-500"
          />
          <Text className="ms-2 font-medium text-gray-600 dark:text-gray-300">
            {status}
          </Text>
        </div>
      );
  case "Active":
      return (
        <div className="flex items-center">
          <Badge
            renderAsDot
            className="bg-green-500 dark:bg-green-400"
          />
          <Text className="ms-2 font-medium text-green-600 dark:text-green-300">
            {status}
          </Text>
        </div>
      );
    case "Disabled":
       return (
        <div className="flex items-center">
          <Badge color="danger" renderAsDot />

          <Text className="ms-2 font-medium text-red-400">{status}</Text>
        </div>
      );

    case "Expired":
      return (
        <div className="flex items-center">
          <Badge
            renderAsDot
            className="bg-red-500 dark:bg-red-400"
          />
          <Text className="ms-2 font-medium text-red-600 dark:text-red-300">
            {status}
          </Text>
        </div>
      );

    case "Terminated":
      return (
        <div className="flex items-center">
          <Badge
            renderAsDot
            className="bg-gray-500 dark:bg-gray-400"
          />
          <Text className="ms-2 font-medium text-gray-600 dark:text-gray-300">
            {status}
          </Text>
        </div>
      );

    default:
      return (
        <div className="flex items-center">
          <Badge
            renderAsDot
            className="bg-gray-400 dark:bg-gray-500"
          />
          <Text className="ms-2 font-medium text-gray-600 dark:text-gray-300">
            {status}
          </Text>
        </div>
      );
  }
}




type Columns = {
  data: any[];
  sortConfig?: any;
  handleSelectAll: any;
  checkedItems: string[];
  onDeleteItem: (id: string) => void;
  onHeaderCellClick: (value: string) => void;
  onChecked?: (id: string) => void;
};

export const getColumns = ({
  data,
  sortConfig,
  checkedItems,
  onDeleteItem,
  onHeaderCellClick,
  handleSelectAll,
  onChecked,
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
    render: (_: any, row: Invoice) => (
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
    title: <HeaderCell title="Customer" />,
    dataIndex: 'customer',
    key: 'customer',
    width: 250,

    render: (_: string, row: Invoice) => (
      <AvatarCard
        src={`https://isomorphic-furyroad.s3.amazonaws.com/public/avatars-blur/avatar-${(row.clientId % 14 + 1).toString().padStart(2, '0')}.webp`}
        name={row.clientName}
        description={row.serial}
      />
    ),
  },
  {
    title: (
      <HeaderCell
        title="Date"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'date'
        }
      />
    ),
    onHeaderCell: () => onHeaderCellClick('date'),
    dataIndex: 'date',
    key: 'date',
    width: 200,
    render: (value: Date) => <DateCell date={value} />,
  },
  {
    title: (
      <HeaderCell
        title="Due Date"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'dueDate'
        }
      />
    ),
    onHeaderCell: () => onHeaderCellClick('dueDate'),
    dataIndex: 'dueDate',
    key: 'dueDate',
    width: 200,
    render: (value: Date) => <DateCell date={value} />,
  },
  {
    title: (
      <HeaderCell
        title="Amount"
        sortable
        ascending={
          sortConfig?.direction === 'asc' && sortConfig?.key === 'amount'
        }
      />
    ),
    onHeaderCell: () => onHeaderCellClick('amount'),
    dataIndex: 'amount',
    key: 'amount',
    width: 140,
    render: (value: string, row: Invoice) => (
      <Text className="font-medium text-gray-700 ">
        {value + " " + row.currency}
      </Text>
    ),
  },
  {
    title: <HeaderCell title="Currency" />,
    dataIndex: 'currency',
    key: 'currency',
    width: 100,
    render: (value: string) => <Text className="font-medium text-gray-700 dark:text-white">{value}</Text>,
  },
  {
    title: <HeaderCell title="Status" />,
    dataIndex: 'status',
    key: 'status',
    width: 100,
    render: (value: string) => getStatusBadge(value[0].toUpperCase() + value.slice(1)),
  },

  {
    title: <></>,
    dataIndex: 'action',
    key: 'action',
    width: 100,
    render: (_: string, row: any) => (
      <div className="flex items-center justify-end gap-3 pe-3">
        <Tooltip
          size="sm"
          content={'Edit Invoice'}
          placement="top"
          color="invert"
        >
          <Link href={routes.invoice.edit(row.id)}>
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
          content={'View Invoice'}
          placement="top"
          color="invert"
        >
          <Link href={routes.invoice.details(row.id)}>
            <ActionIcon
              as="span"
              size="sm"
              variant="outline"
              className="hover:!border-gray-900 hover:text-gray-700"
            >
              <EyeIcon className="h-4 w-4" />
            </ActionIcon>
          </Link>
        </Tooltip>
        <DeletePopover
          title={`Delete the invoice`}
          description={`Are you sure you want to delete this #${row.id} invoice?`}
          onDelete={() => onDeleteItem(row.id)}
        />
      </div>
    ),
  },
];

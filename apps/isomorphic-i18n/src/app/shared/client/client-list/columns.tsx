'use client';

import Link from 'next/link';
import { ClientSTATUSES, type User } from '@/types';
import { routes } from '@/config/routes';
import { Text, Badge, Tooltip, Checkbox, ActionIcon } from 'rizzui';
import { HeaderCell } from '@/app/shared/table';
import EyeIcon from '@components/icons/eye';
import PencilIcon from '@components/icons/pencil';
import AvatarCard from '@ui/avatar-card';
import DateCell from '@ui/date-cell';
import DeletePopover from '@/app/shared/delete-popover';
import {getStatusBadge} from '@/app/shared/invoice/invoice-list/columns';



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
    render: (_: any, row: User) => (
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
      title: (
        <HeaderCell 
          title="Name" 
          sortable
          ascending={
            sortConfig?.direction === 'asc' && sortConfig?.key === 'name'
          }
        />
      ),
      onHeaderCell: () => onHeaderCellClick('name'),
      dataIndex: 'name',
      key: 'name',
      width: 300,
      render: (_: string, user: User) => (
        <AvatarCard
          src={`https://isomorphic-furyroad.s3.amazonaws.com/public/avatars-blur/avatar-${(user.id % 15).toString().padStart(2, '0')}.webp`}
          name={user.name}
          description={user.email}
        />
      ),
    },
    {
      title: (
        <HeaderCell
          title="Type"
        />
      ),
      dataIndex: 'type',
      key: 'type',
      width: 200,
      render: (type: string) => <Text className=" font-medium text-gray-900">{type}</Text>,
    },
    {
      title: (
        <HeaderCell
          title="Phone"
        />
      ),
      dataIndex: 'phone',
      key: 'phone',
      width: 200,
      render: (phone: string) => <Text className=" font-medium text-gray-900">{phone}</Text>,
    },
    {
        title: <HeaderCell title="Currency" />,
        dataIndex: 'currency',
        key: 'currency',
        width: 140,
        render: (currency: User['currency']) => (
          <Text className=" font-medium text-gray-900">{currency}</Text>
        ),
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
          <Link href={routes.client.edit(row.id)}>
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
          <Link href={routes.client.details(row.id)}>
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

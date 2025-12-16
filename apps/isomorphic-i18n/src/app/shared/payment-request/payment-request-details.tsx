'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import { PaymentRequestPrint } from "@/app/shared/payment-request/payment-request-print";
import { QRCodeSVG } from 'qrcode.react';
import { Badge, Title, Text, Loader } from 'rizzui';
import Table from '@/app/shared/table';
import { siteConfig } from '@/config/site.config';
import { paymentRequestsService } from '@/services/payment-requests.service';
import toast from 'react-hot-toast';
import { getStatusBadge } from '@/app/shared/invoice/invoice-list/columns';

const columns = [
  {
    title: '#',
    dataIndex: 'id',
    key: 'id',
    width: 50,
  },
  {
    title: 'Item',
    dataIndex: 'product',
    key: 'product',
    width: 250,
    render: (product: any) => (
      <>
        <Title as="h6" className="mb-0.5 text-sm font-medium">
          {product.title}
        </Title>
        <Text
          as="p"
          className=" max-w-[250px] overflow-hidden truncate text-sm text-gray-500"
        >
          {product.description}
        </Text>
      </>
    ),
  },
  {
    title: 'Quantity',
    dataIndex: 'quantity',
    key: 'quantity',
    width: 200,
  },
  {
    title: 'Unit Price',
    dataIndex: 'unitPrice',
    key: 'unitPrice',
    width: 200,
    render: (value: string) => <Text className="font-medium">{value}</Text>,
  },
  {
    title: 'Total',
    dataIndex: 'total',
    key: 'total',
    width: 200,
    render: (value: string) => <Text className="font-medium">{value}</Text>,
  },
];

function PaymentRequestDetailsListTable({ data }: { data: any[] }) {
  return (
    <Table
      data={data}
      columns={columns}
      variant="minimal"
      rowKey={(record) => record.id}
      scroll={{ x: 660 }}
      className="mb-11"
    />
  );
}

export default function PaymentRequestDetails({ printRef, paymentRequestId }: { printRef: any; paymentRequestId: string }) {
  const [paymentRequest, setPaymentRequest] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPaymentRequest = async () => {
      try {
        const data = await paymentRequestsService.getDetailedById(Number(paymentRequestId));
        setPaymentRequest(data);
      } catch (error) {
        console.error('Failed to fetch payment request:', error);
        toast.error('Failed to load payment request details');
      } finally {
        setLoading(false);
      }
    };

    if (paymentRequestId) {
      fetchPaymentRequest();
    }
  }, [paymentRequestId]);

  if (loading) {
    return (
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center">
        <Loader variant="spinner" size="xl" />
        <Title as="h6" className="-me-2 mt-4 font-medium text-gray-500">
          Loading...
        </Title>
      </div>
    );
  }

  if (!paymentRequest) {
    return (
      <div className="flex h-full min-h-[400px] flex-col items-center justify-center">
        <Text>Payment Request not found</Text>
      </div>
    );
  }

  // Transform items for table
  const paymentRequestItems = paymentRequest.items.map((item: any, index: number) => ({
    id: (index + 1).toString(),
    product: {
      title: item.subject,
      description: item.description,
    },
    quantity: parseFloat(item.qty),     
    unitPrice: `${paymentRequest.currency} ${parseFloat(item.amount).toFixed(2)}`,
    total: `${paymentRequest.currency} ${parseFloat(item.subtotal).toFixed(2)}`,
  }));

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  return (
    <>
      <PaymentRequestPrint ref={printRef} paymentRequest={paymentRequest} />
      <div className="w-full rounded-xl border border-muted p-5 text-sm sm:p-6 lg:p-8 2xl:p-10">
        <div className="mb-12 flex flex-col-reverse items-start justify-between md:mb-16 md:flex-row">
          <Image
            src={siteConfig.logo}
            alt={siteConfig.title}
            className="dark:invert"
            priority
          />
          <div className="mb-4 md:mb-0">
           <Badge
            variant="flat"
            color="success"
            rounded="md"
            className="mb-3 md:mb-2 text-sm font-bold"
          >
            {paymentRequest.status[0].toUpperCase() + paymentRequest.status.slice(1)}
          </Badge>
            <Title as="h6" className="mt-3">{paymentRequest.serial}</Title>
            <Text className="mt-0.5 text-gray-500">Payment Request Number</Text>
          </div>
        </div>

        <div className="mb-12 grid gap-4 xs:grid-cols-2 sm:grid-cols-3 sm:grid-rows-1">
          <div className="">
            <Title as="h6" className="mb-3.5 font-semibold">
              From
            </Title>
            <Text className="mb-1.5 text-sm font-semibold uppercase">
              GadwaFlow Company
            </Text>
            <Text className="mb-1.5">gadwaflow@gadwa.com</Text>
            <Text className="mb-1.5">5th Settlement, New Cairo, Egypt</Text>
            <Text className="mb-4 sm:mb-6 md:mb-8">+20 2 2590 4310</Text>
            <div>
              <Text className="mb-2 text-sm font-semibold">Creation Date</Text>
              <Text>{formatDate(paymentRequest.date)}</Text>
            </div>
          </div>

          <div className="mt-4 xs:mt-0">
            <Title as="h6" className="mb-3.5 font-semibold">
              Bill To
            </Title>
            <Text className="mb-1.5 text-sm font-semibold uppercase">
              {paymentRequest.client.name}
            </Text>
            <Text className="mb-1.5">{paymentRequest.client.email}</Text>
            <Text className="mb-1.5">
              {paymentRequest.paymentType || 'N/A'}
            </Text>
            <Text className="mb-4 sm:mb-6 md:mb-8">{paymentRequest.client.phone}</Text>
            <div>
              <Text className="mb-2 text-sm font-semibold">Due Date</Text>
              <Text>{formatDate(paymentRequest.dueDate)}</Text>
            </div>
          </div>

          {/* <div className="mt-4 flex sm:mt-6 md:mt-0 md:justify-end">
            <QRCodeSVG
              value="https://reactjs.org/"
              className="h-28 w-28 lg:h-32 lg:w-32"
            />
          </div> */}
        </div>

        <PaymentRequestDetailsListTable data={paymentRequestItems} />

        <div className="flex flex-col-reverse items-start justify-between border-t border-muted pb-4 pt-8 xs:flex-row">
          <div className="mt-6 max-w-md pe-4 xs:mt-0">
            <Title
              as="h6"
              className="mb-1 text-xs font-semibold uppercase xs:mb-2 xs:text-sm"
            >
              Notes
            </Title>
            <Text className="leading-[1.7]">
              {paymentRequest.notes || 'No notes available'}
            </Text>
          </div>
          <div className=" w-full max-w-sm">
            <Text className="flex items-center justify-between border-b border-muted pb-3.5 lg:pb-5">
              Subtotal:{' '}
              <Text as="span" className="font-semibold">
                {paymentRequest.currency} {parseFloat(paymentRequest.subtotal).toFixed(2)}
              </Text>
            </Text>
            <Text className="flex items-center justify-between border-b border-muted py-3.5 lg:py-5">
              Discount:{' '}
              <Text as="span" className="font-semibold">
                {paymentRequest.currency} {parseFloat(paymentRequest.discountAmount).toFixed(2)}
              </Text>
            </Text>
            <Text className="flex items-center justify-between border-b border-muted py-3.5 lg:py-5">
              Taxes:
              <Text as="span" className="font-semibold">
                {paymentRequest.currency} {parseFloat(paymentRequest.tax).toFixed(2)}
              </Text>
            </Text>
            <Text className="flex items-center justify-between pt-4 text-base font-semibold text-gray-900 lg:pt-5">
              Total: <Text as="span">{paymentRequest.currency} {parseFloat(paymentRequest.totalAmount).toFixed(2)}</Text>
            </Text>
          </div>
        </div>
      </div>
    </>
  );
}

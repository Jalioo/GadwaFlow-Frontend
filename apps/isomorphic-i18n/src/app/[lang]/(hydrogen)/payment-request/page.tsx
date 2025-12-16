

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { routes } from '@/config/routes';
import { Button } from 'rizzui';
import PageHeader from '@/app/shared/page-header';
import PaymentRequestTable from '@/app/shared/payment-request/payment-request-list/table';
import { PiPlusBold } from 'react-icons/pi';
import ExportButton from '@/app/shared/export-button';
import { paymentRequestsService, PaymentRequest } from '@/services/payment-requests.service';
import toast from 'react-hot-toast';

const pageHeader = {
  title: 'Payment Request List',
  breadcrumb: [
    {
      href: routes.eCommerce.dashboard,
      name: 'Home',
    },
    {
      href: routes.paymentRequest.home,
      name: 'Payment Request',
    },
    {
      name: 'List',
    },
  ],
};


export default function PaymentRequestListPage() {
  const [paymentRequests, setPaymentRequests] = useState<PaymentRequest[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchPaymentRequests = async () => {
    try {
      setLoading(true);
      const data = await paymentRequestsService.getAll();
      setPaymentRequests(data);
    } catch (error) {
      console.error('Failed to fetch payment requests:', error);
      toast.error('Failed to load payment requests');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPaymentRequests();
  }, []);

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <div className="mt-4 flex items-center gap-3 @lg:mt-0">
          <ExportButton
            data={paymentRequests}
            fileName="payment_request_data"
            header="ID,Serial,Client,Date,Due Date,Payment Type,Amount,Currency,Status,Created At"
          />
          <Link href={routes.paymentRequest.create} className="w-full @lg:w-auto">
            <Button as="span" className="w-full @lg:w-auto">
              <PiPlusBold className="me-1.5 h-[17px] w-[17px]" />
              Add Payment Request
            </Button>
          </Link>
        </div>
      </PageHeader>

      <PaymentRequestTable data={paymentRequests} isLoading={loading} onPaymentRequestDeleted={fetchPaymentRequests} />
    </>
  );
}

'use client';

import { useState, useEffect } from 'react';
import { routes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import CreatePaymentRequest from '@/app/shared/payment-request/create-payment-request';
import ImportButton from '@/app/shared/import-button';
import { paymentRequestsService } from '@/services/payment-requests.service';
import { Loader, Title } from 'rizzui';
import toast from 'react-hot-toast';

const pageHeader = {
  title: 'Edit Payment Request',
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
      name: 'Edit',
    },
  ],
};

export default function PaymentRequestEditPage({ params }: { params: { id: string } }) {
  const [paymentRequestData, setPaymentRequestData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPaymentRequest = async () => {
      try {
        const data = await paymentRequestsService.getById(Number(params.id));
        setPaymentRequestData(data);
      } catch (error) {
        console.error('Failed to fetch payment request:', error);
        toast.error('Failed to load payment request');
      } finally {
        setLoading(false);
      }
    };

    fetchPaymentRequest();
  }, [params.id]);

  if (loading) {
    return (
      <>
        <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
          <ImportButton title="Upload File" className="mt-4 @lg:mt-0" />
        </PageHeader>
        <div className="flex h-full min-h-[400px] flex-col items-center justify-center">
          <Loader variant="spinner" size="xl" />
          <Title as="h6" className="-me-2 mt-4 font-medium text-gray-500">
            Loading...
          </Title>
        </div>
      </>
    );
  }

  if (!paymentRequestData) {
    return (
      <>
        <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
          {/* <ImportButton title="Upload File" className="mt-4 @lg:mt-0" /> */}
        </PageHeader>
        <div className="flex items-center justify-center py-10">
          <p>Payment request not found</p>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        {/* <ImportButton title="Upload File" className="mt-4 @lg:mt-0" /> */}
      </PageHeader>

      <CreatePaymentRequest id={params.id} record={paymentRequestData} />
    </>
  );
}

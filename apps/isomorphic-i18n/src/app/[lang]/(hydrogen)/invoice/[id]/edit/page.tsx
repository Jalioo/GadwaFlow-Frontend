'use client';

import { useState, useEffect } from 'react';
import { routes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import CreateInvoice from '@/app/shared/invoice/create-invoice';
import ImportButton from '@/app/shared/import-button';
import { invoicesService } from '@/services/invoices.service';
import { Loader, Title } from 'rizzui';
import toast from 'react-hot-toast';

const pageHeader = {
  title: 'Edit Invoice',
  breadcrumb: [
    {
      href: routes.eCommerce.dashboard,
      name: 'Home',
    },
    {
      href: routes.invoice.home,
      name: 'Invoice',
    },
    {
      name: 'Edit',
    },
  ],
};

export default function InvoiceEditPage({ params }: { params: { id: string } }) {
  const [invoiceData, setInvoiceData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInvoice = async () => {
      try {
        const data = await invoicesService.getById(params.id);
        setInvoiceData(data);
      } catch (error) {
        console.error('Failed to fetch invoice:', error);
        toast.error('Failed to load invoice');
      } finally {
        setLoading(false);
      }
    };

    fetchInvoice();
  }, [params.id]);

  if (loading) {
    return (
      <>
        <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
          {/* <ImportButton title="Upload File" className="mt-4 @lg:mt-0" /> */}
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

  if (!invoiceData) {
    return (
      <>
        <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
          {/* <ImportButton title="Upload File" className="mt-4 @lg:mt-0" /> */}
        </PageHeader>
        <div className="flex items-center justify-center py-10">
          <p>Invoice not found</p>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <ImportButton title="Upload File" className="mt-4 @lg:mt-0" />
      </PageHeader>

      <CreateInvoice id={params.id} record={invoiceData} />
    </>
  );
}

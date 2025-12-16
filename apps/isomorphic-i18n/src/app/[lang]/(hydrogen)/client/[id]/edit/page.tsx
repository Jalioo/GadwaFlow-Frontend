'use client';

import { useState, useEffect } from 'react';
import { routes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import CreateClient from '@/app/shared/client/create-client';
import ImportButton from '@/app/shared/import-button';
import { clientsService } from '@/services/clients.service';
import { Loader, Title } from 'rizzui';
import toast from 'react-hot-toast';

const pageHeader = {
  title: 'Edit Client',
  breadcrumb: [
    {
      href: routes.eCommerce.dashboard,
      name: 'Home',
    },
    {
      href: routes.client.home,
      name: 'Client',
    },
    {
      name: 'Edit',
    },
  ],
};

export default function ClientEditPage({ params }: { params: { id: string } }) {
  const [clientData, setClientData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchClient = async () => {
      try {
        const data = await clientsService.getById(params.id);
        setClientData(data.data.client);
      } catch (error) {
        console.error('Failed to fetch client:', error);
        toast.error('Failed to load client data');
      } finally {
        setLoading(false);
      }
    };

    fetchClient();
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

  if (!clientData) {
    return (
      <>
        <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
          {/* <ImportButton title="Upload File" className="mt-4 @lg:mt-0" /> */}
        </PageHeader>
        <div className="flex items-center justify-center py-10">
          <p>Client not found</p>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <ImportButton title="Upload File" className="mt-4 @lg:mt-0" />
      </PageHeader>

      <CreateClient id={params.id} record={clientData} />
    </>
  );
}

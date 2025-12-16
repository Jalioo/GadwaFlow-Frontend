

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { routes } from '@/config/routes';
import { Button } from 'rizzui';
import PageHeader from '@/app/shared/page-header';
import ClientTable from '@/app/shared/client/client-list/table';
import { PiPlusBold } from 'react-icons/pi';
import ExportButton from '@/app/shared/export-button';
import { clientsService, Client } from '@/services/clients.service';
import toast from 'react-hot-toast';

const pageHeader = {
  title: 'Client List',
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
      name: 'List',
    },
  ],
};


export default function ClientListPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchClients  = async () => {
    try {
      setLoading(true);
      const response = await clientsService.getAll();
      setClients(response.data.data);
    } catch (error) {
      console.error('Failed to fetch clients:', error);
      toast.error('Failed to load clients');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <div className="mt-4 flex items-center gap-3 @lg:mt-0">
          <ExportButton
            data={clients}
            fileName="client_data"
            header="ID,Name,Email,type, phone, Status"
          />
          <Link href={routes.client.create} className="w-full @lg:w-auto">
            <Button as="span" className="w-full @lg:w-auto">
              <PiPlusBold className="me-1.5 h-[17px] w-[17px]" />
              Add Client
            </Button>
          </Link>
        </div>
      </PageHeader>

      <ClientTable data={clients} isLoading={loading} onClientDeleted={fetchClients} />
    </>
  );
}

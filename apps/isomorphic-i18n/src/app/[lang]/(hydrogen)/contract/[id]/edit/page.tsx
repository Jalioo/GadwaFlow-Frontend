'use client';

import { useState, useEffect } from 'react';
import { routes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import CreateContract from '@/app/shared/contract/create-contract';
import ImportButton from '@/app/shared/import-button';
import { contractsService } from '@/services/contracts.service';
import { Loader, Title } from 'rizzui';
import toast from 'react-hot-toast';

const pageHeader = {
  title: 'Edit Contract',
  breadcrumb: [
    {
      href: routes.eCommerce.dashboard,
      name: 'Home',
    },
    {
      href: routes.contract.home,
      name: 'Contract',
    },
    {
      name: 'Edit',
    },
  ],
};

export default function ContractEditPage({ params }: { params: { id: string } }) {
  const [contractData, setContractData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchContract = async () => {
      try {
        const data = await contractsService.getById(Number(params.id));
        setContractData(data);
      } catch (error) {
        console.error('Failed to fetch contract:', error);
        toast.error('Failed to load contract');
      } finally {
        setLoading(false);
      }
    };

    fetchContract();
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

  if (!contractData) {
    return (
      <>
        <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
          {/* <ImportButton title="Upload File" className="mt-4 @lg:mt-0" /> */}
        </PageHeader>
        <div className="flex items-center justify-center py-10">
          <p>Contract not found</p>
        </div>
      </>
    );
  }

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        {/* <ImportButton title="Upload File" className="mt-4 @lg:mt-0" /> */}
      </PageHeader>

      <CreateContract id={params.id} record={contractData} />
    </>
  );
}

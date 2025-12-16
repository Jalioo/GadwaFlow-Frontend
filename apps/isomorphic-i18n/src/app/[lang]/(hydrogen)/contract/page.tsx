

'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { routes } from '@/config/routes';
import { Button } from 'rizzui';
import PageHeader from '@/app/shared/page-header';
import ContractTable from '@/app/shared/contract/contract-list/table';
import { PiPlusBold } from 'react-icons/pi';
import ExportButton from '@/app/shared/export-button';
import { contractsService, Contract } from '@/services/contracts.service';
import toast from 'react-hot-toast';

const pageHeader = {
  title: 'Contract List',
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
      name: 'List',
    },
  ],
};


export default function ContractListPage() {
  const [contracts, setContracts] = useState<Contract[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchContracts = async () => {
    try {
      setLoading(true);
      const data = await contractsService.getAll();
      setContracts(data);
    } catch (error) {
      console.error('Failed to fetch contracts:', error);
      toast.error('Failed to load contracts. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContracts();
  }, []);

  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <div className="mt-4 flex items-center gap-3 @lg:mt-0">
          <ExportButton
            data={contracts}
            fileName="contract_data"
            header="ID,Name,Username,Avatar,Email,Due Date,Amount,Status,Created At"
          />
          <Link href={routes.contract.create} className="w-full @lg:w-auto">
            <Button as="span" className="w-full @lg:w-auto">
              <PiPlusBold className="me-1.5 h-[17px] w-[17px]" />
              Add Contract  
            </Button>
          </Link>
        </div>
      </PageHeader>

      <ContractTable data={contracts} isLoading={loading} onContractDeleted={fetchContracts} />
    </>
  );
}

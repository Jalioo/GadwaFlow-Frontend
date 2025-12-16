'use client';

import { PiDownloadSimpleBold } from 'react-icons/pi';
import ContractDetails from '@/app/shared/contract/contract-details';
import PrintButton from '@/app/shared/print-button';
import { useReactToPrint } from 'react-to-print';
import { useRef } from 'react';
import PageHeader from '@/app/shared/page-header';
import { metaObject } from '@/config/site.config';
import { Button } from 'rizzui';
import { routes } from '@/config/routes';

// export const metadata = {
//   ...metaObject('Contract'),
// };

const pageHeader = {
  title: 'Contract Details',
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
      name: 'Details',
    },
  ],
};

export default function ContractDetailsPage({ params }: { params: { id: string } }) {
    const printRef = useRef(null);
    const handlePrint = useReactToPrint({
      content: () => printRef.current,
    });
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        <div className="mt-4 flex items-center gap-3 @lg:mt-0">
          <PrintButton onClick={handlePrint}/>
          {/* <Button className="w-full @lg:w-auto">
            <PiDownloadSimpleBold className="me-1.5 h-[17px] w-[17px]" />
            Download
          </Button> */}
        </div>
      </PageHeader>

      {/* <ContractDetails printRef={printRef} contractId={params.id} /> */}
    </>
  );
}

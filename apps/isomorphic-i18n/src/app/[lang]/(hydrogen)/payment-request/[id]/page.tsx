'use client';

import { PiDownloadSimpleBold } from 'react-icons/pi';
import PaymentRequestDetails from '@/app/shared/payment-request/payment-request-details';
import PrintButton from '@/app/shared/print-button';
import { useReactToPrint } from 'react-to-print';
import { useRef } from 'react';
import PageHeader from '@/app/shared/page-header';
import { metaObject } from '@/config/site.config';
import { Button } from 'rizzui';
import { routes } from '@/config/routes';

// export const metadata = {
//   ...metaObject('Payment Request'),
// };

const pageHeader = {
  title: 'Payment Request Details',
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
      name: 'Details',
    },
  ],
};

export default function PaymentRequestDetailsPage({ params }: { params: { id: string } }) {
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

      <PaymentRequestDetails printRef={printRef} paymentRequestId={params.id} />
    </>
  );
}

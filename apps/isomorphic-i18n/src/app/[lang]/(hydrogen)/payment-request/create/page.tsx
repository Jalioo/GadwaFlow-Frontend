import { routes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import ImportButton from '@/app/shared/import-button';
import CreatePaymentRequest from '@/app/shared/payment-request/create-payment-request';
import { metaObject } from '@/config/site.config';

export const metadata = {
  ...metaObject('Create Payment Request'),
};

const pageHeader = {
  title: 'Create Payment Request',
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
      name: 'Create',
    },
  ],
};

export default function InvoiceCreatePage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        {/* <ImportButton title="Upload File" className="mt-4 @lg:mt-0" /> */}
      </PageHeader>

      <CreatePaymentRequest />
    </>
  );
}

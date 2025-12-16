import { routes } from '@/config/routes';
import PageHeader from '@/app/shared/page-header';
import ImportButton from '@/app/shared/import-button';
import CreateContract from '@/app/shared/contract/create-contract';
import { metaObject } from '@/config/site.config';
import CreateClient from '@/app/shared/client/create-client';

export const metadata = {
  ...metaObject('Create Contract'),
};

const pageHeader = {
  title: 'Create Contract',
  breadcrumb: [
    {
      href: routes.eCommerce.dashboard,
      name: 'Home',
    },
    {
      href: routes.contract.home,
      name: 'Client',
    },
    {
      name: 'Add',
    },
  ],
};

export default function ContractCreatePage() {
  return (
    <>
      <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb}>
        {/* <ImportButton title="Upload File" className="mt-4 @lg:mt-0" />   */}
      </PageHeader>

      <CreateClient />
    </>
  );
}

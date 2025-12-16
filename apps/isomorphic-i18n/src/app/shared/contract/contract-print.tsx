import Image from 'next/image';
import { forwardRef } from 'react';
import { Text, Title, Badge } from 'rizzui';
import { siteConfig } from '@/config/site.config';
import { QRCodeSVG } from 'qrcode.react';

interface ContractPrintProps {
  contract?: any;
}

export const ContractPrint = forwardRef<HTMLDivElement, ContractPrintProps>(({ contract }, ref) => {
  if (!contract) {
    return null;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "success"
      case "draft":
        return "warning"
      case "completed":
        return "info"
      case "cancelled":
        return "danger"
      default:
        return "secondary"
    }
  };

  return (
    <div className="hidden">
      <div ref={ref}>
        <div className="print-container px-16">
          <table className="w-full">
            <thead>
              <tr>
                <td>
                  <div className="h-10"></div>
                </td>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td>
                  {/* Header section */}
                  <div className="mb-12 flex flex-col-reverse items-start justify-between md:mb-16 md:flex-row">
                    <Image
                      src={siteConfig.logo}
                      alt={siteConfig.title}
                      width={155}
                      height={36}
                      priority
                    />
                    <div className="mb-4 md:mb-0">
                      <Badge
                        variant="flat"
                        color={getStatusBadgeColor(contract.status) as any}
                        rounded="md"
                        className="mb-3 md:mb-2 text-sm font-bold"
                      >
                        {contract.status[0].toUpperCase() + contract.status.slice(1)}
                      </Badge>
                      <Title as="h6" className="mt-3">{contract.serial}</Title>
                      <Text className="mt-0.5 text-gray-500">Contract Number</Text>
                    </div>
                  </div>

                  {/* Contract Title and Description */}
                  <div className="mb-8">
                    <Title as="h2" className="mb-2 text-2xl font-bold">
                      {contract.subject}
                    </Title>
                    <Text className="text-gray-600">{contract.description}</Text>
                  </div>

                  {/* Contract Details Grid */}
                  <div className="mb-12 grid gap-6 grid-cols-3">
                    <div>
                      <Title as="h6" className="mb-3.5 font-semibold">
                        Contract Details
                      </Title>
                      <div className="space-y-3">
                        <div>
                          <Text className="mb-1 text-xs font-medium uppercase text-gray-500">Type</Text>
                          <Text className="font-medium capitalize">{contract.type}</Text>
                        </div>
                        <div>
                          <Text className="mb-1 text-xs font-medium uppercase text-gray-500">Start Date</Text>
                          <Text className="font-medium">{formatDate(contract.start_date)}</Text>
                        </div>
                        <div>
                          <Text className="mb-1 text-xs font-medium uppercase text-gray-500">End Date</Text>
                          <Text className="font-medium">{formatDate(contract.end_date)}</Text>
                        </div>
                      </div>
                    </div>

                    <div>
                      <Title as="h6" className="mb-3.5 font-semibold">
                        Financial Details
                      </Title>
                      <div className="space-y-3">
                        <div>
                          <Text className="mb-1 text-xs font-medium uppercase text-gray-500">Total Amount</Text>
                          <Text className="text-xl font-bold">
                            {contract.currency} {Number.parseFloat(contract.total_amount).toLocaleString()}
                          </Text>
                        </div>
                        <div>
                          <Text className="mb-1 text-xs font-medium uppercase text-gray-500">Currency</Text>
                          <Text className="font-medium">{contract.currency}</Text>
                        </div>
                        {contract.sale_agent && (
                          <div>
                            <Text className="mb-1 text-xs font-medium uppercase text-gray-500">Sales Agent</Text>
                            <Text className="font-medium">{contract.sale_agent}</Text>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <Title as="h6" className="mb-3.5 font-semibold">
                        Client Information
                      </Title>
                      <div className="space-y-3">
                        <div>
                          <Text className="mb-1 text-xs font-medium uppercase text-gray-500">Client Name</Text>
                          <Text className="font-semibold">{contract.client?.name}</Text>
                        </div>
                        <div>
                          <Text className="mb-1 text-xs font-medium uppercase text-gray-500">Email</Text>
                          <Text className="font-medium">{contract.client?.email}</Text>
                        </div>
                        <div>
                          <Text className="mb-1 text-xs font-medium uppercase text-gray-500">Phone</Text>
                          <Text className="font-medium">{contract.client?.phone}</Text>
                        </div>
                      </div>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>

            {/* Footer gap for every page break */}
            <tfoot>
              <tr>
                <td>
                  <div className="h-16"></div>
                </td>
              </tr>
            </tfoot>
          </table>
          {/* Powered by section */}
          <div className="fixed bottom-4 start-0 mt-6 w-full border-t border-muted pt-4 text-center text-gray-900 dark:text-gray-0">
            Powered By <span className="font-bold">GadwaFlow</span>
          </div>
        </div>
      </div>
    </div>
  );
});

ContractPrint.displayName = 'ContractPrint';

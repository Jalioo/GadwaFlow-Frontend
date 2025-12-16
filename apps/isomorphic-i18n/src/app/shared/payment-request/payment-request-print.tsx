import Image from 'next/image';
import { forwardRef } from 'react';
import { Text, Title } from 'rizzui';
import { siteConfig } from '@/config/site.config';
import { QRCodeSVG } from 'qrcode.react';

interface PaymentRequestPrintProps {
  paymentRequest?: any;
}

export const PaymentRequestPrint = forwardRef<HTMLDivElement, PaymentRequestPrintProps>(({ paymentRequest }, ref) => {
  if (!paymentRequest) {
    return null;
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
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
                      <Title as="h6">{paymentRequest.serial}</Title>
                      <Text className="mt-0.5 text-gray-500">Payment Request Number</Text>
                    </div>
                  </div>

                  {/* Billing info section */}
                  <div className="mb-12 grid gap-4 grid-cols-3">
                    <div className="">
                      <Title as="h6" className="mb-3.5 font-semibold">
                        From
                      </Title>
                      <Text className="mb-1.5 text-sm font-semibold uppercase">
                        GadwaFlow Company
                      </Text>
                      <Text className="mb-1.5">gadwaflow@gadwa.com</Text>
                      <Text className="mb-1.5">5th Settlement, New Cairo, Governorate 11835, Egypt</Text>
                      <Text className="mb-4 sm:mb-6 md:mb-8">+20 2 2590 4310</Text>
                      <div>
                        <Text className="mb-2 text-sm font-semibold">Creation Date</Text>
                        <Text>{formatDate(paymentRequest.date)}</Text>
                      </div>
                    </div>

                    <div>
                      <Title as="h6" className="mb-3.5 font-semibold">
                        Bill To
                      </Title>
                      <Text className="mb-1.5 text-sm font-semibold uppercase">
                        {paymentRequest.client.name}
                      </Text>
                      <Text className="mb-1.5">{paymentRequest.client.email}</Text>
                      <Text className="mb-1.5">
                        {paymentRequest.delivery_address || 'N/A'}
                      </Text>
                      <Text className="mb-4">{paymentRequest.client.phone}</Text>
                      <div>
                        <Text className="mb-2 text-sm font-semibold">Due Date</Text>
                        <Text>{formatDate(paymentRequest.due_date)}</Text>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <QRCodeSVG
                        value="https://reactjs.org/"
                        className="h-28 w-28"
                      />
                    </div>
                  </div>

                  {/* Table section */}
                  <div className="mt-12 w-full break-inside-auto border-b">
                    <div className="invoice-print-table-header !mb-2 grid break-inside-avoid grid-cols-12 gap-2 px-2 font-medium">
                      <span className="col-span-1 block py-2 text-start">#</span>
                      <span className="col-span-5 block py-2 text-start">Item</span>
                      <span className="col-span-2 block py-2 text-end">Quantity</span>
                      <span className="col-span-2 block py-2 text-end">Unit Price</span>
                      <span className="col-span-2 block py-2 text-end">Total</span>
                    </div>
                    {paymentRequest.items.map((item: any, index: number) => (
                      <div
                        key={item.id}
                        className="!mb-2 grid break-inside-avoid grid-cols-12 gap-2 px-2"
                      >
                        <span className="col-span-1 block py-2">{index + 1}</span>
                        <span className="col-span-5 block py-2">
                          <Text className="font-medium">{item.subject}</Text>
                          <Text className="text-xs text-gray-500 line-clamp-2">
                            {item.description}
                          </Text>
                        </span>
                        <span className="col-span-2 block py-2 text-end">
                          {parseFloat(item.qty)}
                        </span>
                        <span className="col-span-2 block py-2 text-end">
                          {paymentRequest.currency} {parseFloat(item.amount).toFixed(2)}
                        </span>
                        <span className="col-span-2 block py-2 text-end">
                          {paymentRequest.currency} {parseFloat(item.subtotal).toFixed(2)}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Totals and Notes section */}
                  <div className="flex items-start justify-between border-t border-muted pb-4 pt-8 mt-8">
                    <div className="max-w-md pe-4">
                      <Title
                        as="h6"
                        className="mb-2 text-sm font-semibold uppercase"
                      >
                        Notes
                      </Title>
                      <Text className="leading-[1.7]">
                        {paymentRequest.notes || 'No notes available'}
                      </Text>
                    </div>
                    <div className="w-full max-w-sm">
                      <Text className="flex items-center justify-between border-b border-muted pb-3.5">
                        Subtotal:{' '}
                        <Text as="span" className="font-semibold">
                          {paymentRequest.currency} {parseFloat(paymentRequest.subtotal).toFixed(2)}
                        </Text>
                      </Text>
                      <Text className="flex items-center justify-between border-b border-muted py-3.5">
                        Discount:{' '}
                        <Text as="span" className="font-semibold">
                          {paymentRequest.currency} {parseFloat(paymentRequest.discount_amount).toFixed(2)}
                        </Text>
                      </Text>
                      <Text className="flex items-center justify-between border-b border-muted py-3.5">
                        Taxes:
                        <Text as="span" className="font-semibold">
                          {paymentRequest.currency} {parseFloat(paymentRequest.tax).toFixed(2)}
                        </Text>
                      </Text>
                      <Text className="flex items-center justify-between pt-4 text-base font-semibold text-gray-900">
                        Total: <Text as="span">{paymentRequest.currency} {parseFloat(paymentRequest.total_amount).toFixed(2)}</Text>
                      </Text>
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

PaymentRequestPrint.displayName = 'PaymentRequestPrint';

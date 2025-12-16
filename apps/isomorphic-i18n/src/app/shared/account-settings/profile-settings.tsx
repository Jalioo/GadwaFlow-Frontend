"use client";

import Image from "next/image";
import { PiSealCheckFill , PiUserCircle, PiPhone, PiCircle, PiBuildings, PiCurrencyDollar, PiReceipt } from "react-icons/pi";
import { Badge, Title, Text, Loader } from "rizzui";
import toast from "react-hot-toast";
import { useTranslation } from "@/app/i18n/client";
import RecentPayments from "@/app/shared/customer-profile/recent-payments"
import FileStats from "@/app/shared/file/dashboard/file-stats";
import { getStatusBadge } from '@/app/shared/invoice/invoice-list/columns';




export default function ProfileSettingsView({ 
  lang, 
  client, 
  isLoading 
}: { 
  lang?: string; 
  client?: any;
  isLoading?: boolean;
}) {

  const { t } = useTranslation(lang!, "form");

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader variant="spinner" size="xl" />
      </div>
    );
  }

  if (!client) {
    return (
      <div className="flex items-center justify-center py-20">
        <Text className="text-gray-500">No client data available</Text>
      </div>
    );
  }

  return (
    <>
      <ProfileHeader
        title={client.name}
        description={client.email}
        clientData={{
          phone: client.phone,
          type: client.type,
          status: client.status,
          taxNumber: client.tax_number,
          currency: client.currency,
          createdBy: client.created_by?.toString() || 'N/A'
        }}
      />
      <FileStats className="mt-8" />
      <RecentPayments />
    </>
  )
}

export function ProfileHeader({
  title,
  description,
  clientData,
}: {
  title: string
  description?: string
  clientData?: {
    phone: string
    type: string
    currency: string
    createdBy: string
    status: string
    taxNumber: string
  }
}) {


  return (
    <div className="relative z-10 mx-auto w-full max-w-screen-2xl border-b border-muted pb-10">
        <div className="flex items-center gap-8">
          <div className="flex w-[300px] flex-col items-center text-center">
          <div className="relative aspect-square w-[110px] overflow-hidden rounded-full border-[6px] border-white bg-gray-100 shadow-lg">
            <Image
              src="https://isomorphic-furyroad.s3.amazonaws.com/public/profile-image.webp"
              alt="profile-pic"
              fill
              sizes="110px"
            />
          </div>

          <Title
            as="h2"
            className="mt-4 inline-flex items-center gap-2 text-xl font-bold text-gray-900"
          >
            {title}
            <PiSealCheckFill className="h-5 w-5 text-primary" />
          </Title>

          {description && (
            <Text className="mt-1 text-sm text-gray-500">{description}</Text>
          )}
        </div>

        {clientData && (
          <div className="flex-1">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {/* Phone */}
              <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                <PiPhone className="-mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <Text className="text-xs uppercase text-muted-foreground">Phone</Text>
                  <Text className="font-semibold">{clientData.phone}</Text>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                <PiCurrencyDollar className="-mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <Text className="text-xs uppercase text-muted-foreground">Currency</Text>
                  <Text className="font-semibold">{clientData.currency}</Text>
                </div>
              </div>

              {/* Tax */}
              <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                <PiReceipt  className="-mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <Text className="text-xs uppercase text-muted-foreground">Tax Number</Text>
                  <Text className="font-semibold">{clientData.taxNumber}</Text>
                </div>
              </div>

              {/* Type */}
              <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                <PiBuildings className="-mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <Text className="text-xs uppercase text-muted-foreground">Type</Text>
                  <Text className="capitalize font-semibold">{clientData.type}</Text>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                <PiCircle  className="-mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <Text className="text-xs uppercase text-muted-foreground">Status</Text>
                  {getStatusBadge(clientData.status[0].toUpperCase() + clientData.status.slice(1))}
                </div>
              </div>

              {/* Tax */}
              <div className="flex items-start gap-3 rounded-lg border border-border p-4">
                <PiUserCircle className="-mt-0.5 h-5 w-5 text-primary" />
                <div>
                  <Text className="text-xs uppercase text-muted-foreground">Created By</Text>
                  <Text className="font-semibold">Mahmoud Adel</Text>
                </div>
              </div>
            </div>
          </div>
        )}

        </div>
      </div>
  )
}
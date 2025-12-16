
"use client"

import { useState, useEffect } from "react"
import { Badge, Title, Text, Loader } from "rizzui"
import { PiPencil, PiTrash, PiPrinter, PiFileText , PiCalendar, PiCurrencyDollar, PiUserCircle, PiBuildingOffice, PiPhone, PiEnvelopeSimple } from "react-icons/pi"
import { contractsService } from '@/services/contracts.service';
import toast from 'react-hot-toast';
import { useReactToPrint } from 'react-to-print';
import { ContractPrint } from '@/app/shared/contract/contract-print';
import { useRouter } from 'next/navigation';
import { routes } from '@/config/routes';
import { getStatusBadge } from '@/app/shared/invoice/invoice-list/columns';


export default function ContractDetails({ printRef, contractId }: { printRef: any; contractId: number }) {
  const [contract, setContract] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const handlePrint = useReactToPrint({
    content: () => printRef.current,
  });
  
    useEffect(() => {
      const fetchContract = async () => {
        try {
          const data = await contractsService.getDetailedById(contractId);
          setContract(data);
        } catch (error) {
          console.error('Failed to fetch contract:', error);
          toast.error('Failed to load contract details');
        } finally {
          setLoading(false);
        }
      };
  
      if (contractId) {
        fetchContract();
      }
    }, [contractId]);

  const handleEdit = () => {
    router.push(routes.contract.edit(contractId.toString()));
  }

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this contract?")) {
      try {
        await contractsService.delete(contractId);
        toast.success('Contract deleted successfully');
        router.push(routes.contract.home);
      } catch (error) {
        console.error('Failed to delete contract:', error);
        toast.error('Failed to delete contract');
      }
    }
  }
  
    if (loading) {
      return (
        <div className="flex h-full min-h-[400px] flex-col items-center justify-center">
          <Loader variant="spinner" size="xl" />
          <Title as="h6" className="-me-2 mt-4 font-medium text-gray-500">
            Loading...
          </Title>
        </div>
      );
    }
  
    if (!contract) {
      return (
        <div className="flex h-full min-h-[400px] flex-col items-center justify-center">
          <Text>Contract not found</Text>
        </div>
      );
    }

  if (loading) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-muted border-t-primary" />
          <Title as="h6" className="text-gray-500">
            Loading...
          </Title>
        </div>
      </div>
    )
  }

  if (!contract) {
    return (
      <div className="flex min-h-[400px] items-center justify-center">
        <Text>Contract not found</Text>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }



  return (
    <>
      <ContractPrint ref={printRef} contract={contract} />
      <div className="h-full w-full space-y-6 overflow-y-auto p-6">
      <div className="flex items-center justify-between rounded-lg border border-muted bg-card p-4">
        <div>
          <Title as="h4" className="text-lg font-semibold">
            Contract Details
          </Title>
          <Text className="text-sm text-muted-foreground">View and manage contract information</Text>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm font-medium text-foreground shadow-sm transition-all hover:bg-accent hover:shadow"
          >
            <PiPrinter className="h-4 w-4" />
            <span className="hidden sm:inline">Print</span>
          </button>
          <button
            onClick={handleEdit}
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-all hover:opacity-90 hover:shadow"
          >
            <PiPencil className="h-4 w-4" />
            <span className="hidden sm:inline">Edit</span>
          </button>
          <button
            onClick={handleDelete}
            className="inline-flex items-center gap-2 rounded-lg bg-destructive px-4 py-2.5 text-sm font-medium text-destructive-foreground shadow-sm transition-all hover:opacity-90 hover:shadow"
          >
            <PiTrash className="h-4 w-4" />
            <span className="hidden sm:inline">Delete</span>
          </button>
        </div>
      </div>

      <div ref={printRef} className="rounded-lg border border-muted bg-card p-6 shadow-sm lg:p-8">
        {/* Header Section */}
        <div className="mb-10 flex flex-col-reverse items-start justify-between gap-4 md:flex-row">
          <div className="flex-1">
            <Title as="h2" className="mb-2 text-2xl font-bold text-foreground">
              {contract.subject}
            </Title>
            <Text className="text-muted-foreground">{contract.description}</Text>
          </div>
          <div className="flex flex-col items-start md:items-end">
            {getStatusBadge(contract.status[0].toUpperCase() + contract.status.slice(1)) as any}
            <Title as="h5" className="text-lg font-semibold">
              {contract.serial}
            </Title>
            <Text className="text-sm text-muted-foreground">Contract Number</Text>
          </div>
        </div>

        {/* Main Contract Details */}
        <div className="mb-10 grid gap-6 lg:grid-cols-2">
            {/* Contract Information Card */}
            <div className="space-y-6 rounded-xl border border-border bg-accent/50 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <PiFileText className="h-5 w-5 text-primary" />
                </div>
                <Title as="h4" className="text-lg font-semibold text-foreground">
                  Contract Details
                </Title>
              </div>

              <div className="space-y-4">
                <div className="flex items-start justify-between border-b border-border/50 pb-3">
                  <div>
                    <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Type</Text>
                    <Text className="text-base font-semibold capitalize text-foreground">{contract.type}</Text>
                  </div>
                  <PiCalendar className="h-5 w-5 text-muted-foreground" />
                </div>

                <div className="flex items-start justify-between border-b border-border/50 pb-3">
                  <div>
                    <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Start Date
                    </Text>
                    <Text className="text-base font-semibold text-foreground">{formatDate(contract.startDate)}</Text>
                  </div>
                </div>

                <div className="flex items-start justify-between border-b border-border/50 pb-3">
                  <div>
                    <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      End Date
                    </Text>
                    <Text className="text-base font-semibold text-foreground">{formatDate(contract.endDate)}</Text>
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <div>
                    <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Auto Renew
                    </Text>
                    <Badge
                      variant="flat"
                      color={contract.autoRenew ? "success" : "secondary"}
                      rounded="md"
                      className="text-xs font-semibold"
                    >
                      {contract.autoRenew ? "Yes" : "No"}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Financial Information Card */}
            <div className="space-y-6 rounded-xl border border-border bg-accent/50 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                  <PiCurrencyDollar className="h-5 w-5 text-primary" />
                </div>
                <Title as="h4" className="text-lg font-semibold text-foreground">
                  Financial Details
                </Title>
              </div>

              <div className="space-y-4">
                <div className="rounded-lg bg-gradient-to-br from-primary/10 to-primary/5 p-4">
                  <Text className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    Total Amount
                  </Text>
                  <Text className="text-base font-bold text-foreground">
                    {contract.currency} {Number.parseFloat(contract.totalAmount).toLocaleString()}
                  </Text>
                </div>

                <div className="flex items-start justify-between border-b border-border/50 pb-3">
                  <div>
                    <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Currency
                    </Text>
                    <Text className="text-base font-semibold text-foreground">{contract.currency}</Text>
                  </div>
                </div>

                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                      Sales Agent
                    </Text>
                    <div className="flex items-center gap-2">
                      <PiUserCircle className="h-5 w-5 text-muted-foreground" />
                      <Text className="text-base font-semibold text-foreground">{contract.saleAgent}</Text>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-border bg-card shadow-sm">
          <div className="border-b border-border bg-accent/30 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                <PiBuildingOffice className="h-5 w-5 text-primary" />
              </div>
              <Title as="h4" className="text-lg font-semibold text-foreground">
                Client Information
              </Title>
            </div>
          </div>

          <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <PiUserCircle className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Name</Text>
                <Text className="truncate text-base font-semibold text-foreground">{contract.client.name}</Text>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border  p-4">
              <PiPhone className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Phone</Text>
                <Text className="truncate text-base font-semibold text-foreground">{contract.client.phone}</Text>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border  p-4">
              <PiEnvelopeSimple className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Email</Text>
                <Text className="truncate text-base font-semibold text-foreground">{contract.client.email}</Text>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border  p-4">
              <PiFileText className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Type</Text>
                <Text className="truncate text-base font-semibold capitalize text-foreground">
                  {contract.client.type}
                </Text>
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <div className="mt-0.5 h-5 w-5 flex-shrink-0">
                <div className="h-full w-full rounded-full bg-primary/20" />
              </div>
              <div className="min-w-0 flex-1">
                <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">Status</Text>
                {getStatusBadge(contract.client.status[0].toUpperCase() + contract.client.status.slice(1)) as any}
              </div>
            </div>

            <div className="flex items-start gap-3 rounded-lg border border-border p-4">
              <PiFileText className="mt-0.5 h-5 w-5 flex-shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <Text className="mb-1 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  Tax Number
                </Text>
                <Text className="truncate text-base font-semibold text-foreground">{contract.client.taxNumber}</Text>
              </div>
            </div>
          </div>
        </div>

        {/* Notes Section */}
        {contract.notes && (
          <div className="rounded-lg border border-muted bg-muted/20 p-6">
            <Title as="h6" className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
              Notes
            </Title>
            <Text className="leading-relaxed text-foreground">{contract.notes}</Text>
          </div>
        )}
      </div>
    </div>
    </>
  )
}










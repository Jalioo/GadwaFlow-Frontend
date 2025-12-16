"use client"

import { useState, useEffect, useCallback } from "react";
import { useParams } from "next/navigation";
import PageHeader from '@/app/shared/page-header';
import ProfileSettingsNav from '@/app/shared/client/client-profile/profile-setting-nav';
import ProfileSettingsView from '@/app/shared/account-settings/profile-settings';
import InvoiceTable from '@/app/shared/invoice/invoice-list/table';
import { clientsService } from '@/services/clients.service';
import toast from 'react-hot-toast';
import AppointmentListStats from '@/app/shared/appointment/appointment-list/stats';
import PaymentRequestTable from "@/app/shared/payment-request/payment-request-list/table";

const pageHeader = {
  title: "Account Settings",
  breadcrumb: [
    {
      href: "/",
      name: "Home",
    },
    {
      href: "/client",
      name: "Clients",
    },
    {
      name: "Client Profile",
    },
  ],
}

export default function AccountSettingsPage() {
  const params = useParams()
  const clientId = params.id as string

  const [activeTab, setActiveTab] = useState("profile")
  const [client, setClient] = useState<any>(null);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [paymentRequests, setPaymentRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchClient = useCallback(async () => {
    try {
      setLoading(true);
      const response = await clientsService.getById(clientId);
      setClient(response.data.client);
    } catch (error: any) {
      console.error('Failed to fetch client:', error);
      toast.error(error?.message || 'Failed to fetch client data');
    } finally {
      setLoading(false);
    }
  }, [clientId]);

  const fetchInvoices = useCallback(async () => {
    try {
      setLoading(true);
      const invoices = await clientsService.getClientInvoices(clientId);
      setInvoices(invoices);
    } catch (error: any) {
      console.error('Failed to fetch client invoices:', error);
      toast.error(error?.message || 'Failed to fetch invoices');
      setInvoices([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  }, [clientId]);

    const fetchPaymentRequests = useCallback(async () => {
    try {
      setLoading(true);
      const paymentRequests = await clientsService.getClientPaymentRequests(clientId);
      setPaymentRequests(paymentRequests);
    } catch (error: any) {
      console.error('Failed to fetch client payment requests:', error);
      toast.error(error?.message || 'Failed to fetch payment requests');
      setPaymentRequests([]);
    } finally {
      setLoading(false);
    }
  }, [clientId]);

  useEffect(() => {
    if (activeTab === 'profile') {
      fetchClient();
    } else if (activeTab === 'invoices') {
      fetchInvoices();
    } else if (activeTab === 'payment-requests') {
      fetchPaymentRequests();
    }

  }, [activeTab, fetchClient, fetchInvoices, fetchPaymentRequests]);

  return (
    <>
                {/* Header */}
        <PageHeader title={pageHeader.title} breadcrumb={pageHeader.breadcrumb} />

        {/* Tabs Navigation */}
        <ProfileSettingsNav activeTab={activeTab} onTabChange={setActiveTab} />

        {/* Tab Content */}
        <div className="mt-8">
          {activeTab === "profile" && <ProfileSettingsView client={client} isLoading={loading} />}
          {activeTab === "invoices" && (
            <>
              <AppointmentListStats />
              <InvoiceTable data={invoices} isLoading={loading} onInvoiceDeleted={fetchInvoices} />
            </>
            )}

          {/* {activeTab === "payments" && <PaymentsTab clientId={clientId} />} */}
          {activeTab === "payment-requests" &&(
            <>
              <AppointmentListStats />
              <PaymentRequestTable data={paymentRequests} isLoading={loading} onPaymentRequestDeleted={fetchPaymentRequests} />
            </>
            )}
        </div>
        </>
  )
}

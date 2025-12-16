import { apiService } from './api.service';
import { Invoice } from './invoices.service';
import { PaymentRequest } from './payment-requests.service';

export interface Client {
  id: number;
  name: string;
  email: string;
  phone: string;
  type: 'company' | 'individual';
  tax_number: string;
  currency: string;
  status: 'active' | 'disabled';
  created_by: number;
  created_at: string;
  updated_at: string;
}

export interface ClientsResponse {
  success: boolean;
  message: string;
  data: {
    current_page: number;
    data: Client[];
    total: number;
  };
}

export interface ClientResponse {
  success: boolean;
  message: string;
  data: {
    client: Client;
  };
}

export interface CreateClientInput {
  name: string;
  email: string;
  phone: string;
  type: 'company' | 'individual';
  tax_number: string;
  currency: string;
  status: 'active' | 'disabled';
}

export interface DeleteResponse {
  success: boolean;
  message: string;
}

export interface ApiClientInvoice {
  id: number;
  payment_request_id: number | null;
  client_id: number;
  serial: string;
  date: string;
  due_date: string;
  payment_days: number | null;
  paid_at: string | null;
  cancelled_at: string | null;
  cancellation_reason: string | null;
  payment_method: string;
  delivery_address: string;
  subtotal: string;
  tax: string;
  discount_amount: string;
  discount_type: string;
  total_amount: string;
  currency: string;
  sale_agent: string;
  notes: string;
  created_by: number;
  status: string;
  created_at: string;
  updated_at: string;
  client?: {
    id: number;
    name: string;
    email: string;
  };
}
export interface ApiClientPaymentRequest {
  id: number;
  client_id: number;
  serial: string;
  date: string;
  due_date: string;
  payment_type: string;
  project_name: string;
  description: string;
  subtotal: string;
  tax: string;
  discount_amount: string;
  discount_type: string;
  total_amount: string;
  currency: string;
  sale_agent: string;
  notes: string;
  created_by: number;
  status: string;
  created_at: string;
  updated_at: string;
  client?: {
    id: number;
    name: string;
    email: string;
  };
}
  


export interface ClientInvoicesResponse {
  success: boolean;
  message: string;
  data: {
    current_page: number;
    data: ApiClientInvoice[];
    total: number;
  };
}
export interface ClientPaymentRequestsResponse {
  success: boolean;
  message: string;
  data: {
    current_page: number;
    data: ApiClientPaymentRequest[];
    total: number;
  };
}


class ClientsService {
  private transformClientInvoice(apiInvoice: ApiClientInvoice): Invoice {
    return {
      id: apiInvoice.id,
      serial: apiInvoice.serial,
      clientId: apiInvoice.client_id,
      clientName: apiInvoice.client?.name || '',
      email: apiInvoice.client?.email || '',
      date: apiInvoice.date,
      dueDate: apiInvoice.due_date,
      amount: apiInvoice.total_amount,
      currency: apiInvoice.currency,
      status: apiInvoice.status,
      paymentMethod: apiInvoice.payment_method,
      createdAt: apiInvoice.created_at,
    };
  }
  private transformClientPaymentRequest(apiPaymentRequest: ApiClientPaymentRequest): PaymentRequest {
    return {
      id: apiPaymentRequest.id,
      serial: apiPaymentRequest.serial,
      clientId: apiPaymentRequest.client_id,
      date: apiPaymentRequest.date,
      dueDate: apiPaymentRequest.due_date,
      paymentType: apiPaymentRequest.payment_type,
      projectName: apiPaymentRequest.project_name,
      description: apiPaymentRequest.description,
      subtotal: apiPaymentRequest.subtotal,
      tax: apiPaymentRequest.tax,
      discountAmount: apiPaymentRequest.discount_amount,
      discountType: apiPaymentRequest.discount_type,
      totalAmount: apiPaymentRequest.total_amount,
      currency: apiPaymentRequest.currency,
      saleAgent: apiPaymentRequest.sale_agent,
      notes: apiPaymentRequest.notes,
      createdBy: apiPaymentRequest.created_by,
      status: apiPaymentRequest.status,
      createdAt: apiPaymentRequest.created_at,
      updatedAt: apiPaymentRequest.updated_at,
      client: apiPaymentRequest.client ? {
        id: apiPaymentRequest.client.id,
        name: apiPaymentRequest.client.name,
        phone: '',
        email: apiPaymentRequest.client.email,
        type: '',
        taxNumber: '',
        currency: '',
        createdBy: 0,
        status: '',
        createdAt: null,
        updatedAt: '',
      } : undefined,
    };
  }

  getAll() {
    return apiService.get<ClientsResponse>('/business/clients');
  }
  
  getById(id: string | number) {
    return apiService.get<ClientResponse>(`/business/clients/${id}`);
  }
  
  async getClientInvoices(id: string | number): Promise<Invoice[]> {
    const response = await apiService.get<ClientInvoicesResponse>(`/business/clients/${id}/invoices`);
    return response.data.data.map(invoice => this.transformClientInvoice(invoice));
  }

    async getClientPaymentRequests(id: string | number): Promise<PaymentRequest[]> {
    const response = await apiService.get<ClientPaymentRequestsResponse>(`/business/clients/${id}/payment-requests`);
    return response.data.data.map(paymentRequest => this.transformClientPaymentRequest(paymentRequest));
  }
  
  create(data: CreateClientInput) {
    return apiService.post<ClientResponse>('/business/clients', data);
  }
  
  update(id: string | number, data: Partial<CreateClientInput>) {
    return apiService.put<ClientResponse>(`/business/clients/${id}`, data);
  }
  
  delete(id: string | number) {
    return apiService.delete<DeleteResponse>(`/business/clients/${id}`);
  }
}

export const clientsService = new ClientsService();

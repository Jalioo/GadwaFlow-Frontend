import { apiService } from './api.service';

// API Response Types (snake_case from Laravel)
export interface ApiAddress {
  id: number;
  client_id: number;
  country: string;
  state: string;
  city: string;
  street: string;
  building: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface ApiBillingAddress {
  id: number;
  client_id: number;
  bank: string;
  account_number: string;
  iban: string;
  swift: string;
  currency: string;
  status: string;
  created_at: string;
  updated_at: string;
}

export interface ApiPaymentRequestClient {
  id: number;
  name: string;
  phone: string;
  email: string;
  type: string;
  tax_number: string;
  currency: string;
  created_by: number;
  status: string;
  created_at: string | null;
  updated_at: string;
  addresses?: ApiAddress[];
  billing_addresses?: ApiBillingAddress[];
}

export interface ApiPaymentRequestItem {
  id: number;
  payment_request_id: number;
  subject: string | null;
  description: string;
  qty: string;
  amount: string;
  tax: string;
  subtotal: string;
}

export interface ApiPaymentRequest {
  id: number;
  client_id: number;
  serial: string;
  date: string;
  due_date: string;
  payment_type: string;
  project_name?: string;
  description?: string;
  subtotal?: string;
  tax?: string;
  discount_amount?: string;
  discount_type?: string;
  total_amount: string;
  currency: string;
  sale_agent: string;
  notes?: string;
  created_by: number;
  status: string;
  created_at: string;
  updated_at: string;
  client?: ApiPaymentRequestClient;
  items?: ApiPaymentRequestItem[];
}

// UI Types (camelCase)
export interface Address {
  id: number;
  clientId: number;
  country: string;
  state: string;
  city: string;
  street: string;
  building: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface BillingAddress {
  id: number;
  clientId: number;
  bank: string;
  accountNumber: string;
  iban: string;
  swift: string;
  currency: string;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaymentRequestClient {
  id: number;
  name: string;
  phone: string;
  email: string;
  type: string;
  taxNumber: string;
  currency: string;
  createdBy: number;
  status: string;
  createdAt: string | null;
  updatedAt: string;
  addresses?: Address[];
  billingAddresses?: BillingAddress[];
}

export interface PaymentRequestItem {
  id: number;
  paymentRequestId: number;
  subject: string | null;
  description: string;
  qty: string;
  amount: string;
  tax: string;
  subtotal: string;
}

export interface PaymentRequest {
  id: number;
  clientId: number;
  serial: string;
  date: string;
  dueDate: string;
  paymentType: string;
  projectName?: string;
  description?: string;
  subtotal?: string;
  tax?: string;
  discountAmount?: string;
  discountType?: string;
  totalAmount: string;
  currency: string;
  saleAgent: string;
  notes?: string;
  createdBy: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  client?: PaymentRequestClient;
  items?: PaymentRequestItem[];
}

// Form Input Type
export interface CreatePaymentRequestInput {
  client_id: number;
  serial?: string;
  date: string;
  due_date: string;
  payment_type: string;
  project_name?: string;
  description?: string;
  subtotal?: number;
  tax?: number;
  discount_amount?: number;
  discount_type?: string;
  total_amount: number;
  currency: string;
  sale_agent?: string;
  notes?: string;
  status: string;
  items?: Array<{
    subject?: string | null;
    description: string;
    qty: number;
    amount: number;
    tax: number;
    subtotal: number;
  }>;
}

// Transform functions
function transformAddress(apiAddress: ApiAddress): Address {
  return {
    id: apiAddress.id,
    clientId: apiAddress.client_id,
    country: apiAddress.country,
    state: apiAddress.state,
    city: apiAddress.city,
    street: apiAddress.street,
    building: apiAddress.building,
    status: apiAddress.status,
    createdAt: apiAddress.created_at,
    updatedAt: apiAddress.updated_at,
  };
}

function transformBillingAddress(apiBilling: ApiBillingAddress): BillingAddress {
  return {
    id: apiBilling.id,
    clientId: apiBilling.client_id,
    bank: apiBilling.bank,
    accountNumber: apiBilling.account_number,
    iban: apiBilling.iban,
    swift: apiBilling.swift,
    currency: apiBilling.currency,
    status: apiBilling.status,
    createdAt: apiBilling.created_at,
    updatedAt: apiBilling.updated_at,
  };
}

function transformClient(apiClient: ApiPaymentRequestClient): PaymentRequestClient {
  return {
    id: apiClient.id,
    name: apiClient.name,
    phone: apiClient.phone,
    email: apiClient.email,
    type: apiClient.type,
    taxNumber: apiClient.tax_number,
    currency: apiClient.currency,
    createdBy: apiClient.created_by,
    status: apiClient.status,
    createdAt: apiClient.created_at,
    updatedAt: apiClient.updated_at,
    addresses: apiClient.addresses?.map(transformAddress),
    billingAddresses: apiClient.billing_addresses?.map(transformBillingAddress),
  };
}

function transformItem(apiItem: ApiPaymentRequestItem): PaymentRequestItem {
  return {
    id: apiItem.id,
    paymentRequestId: apiItem.payment_request_id,
    subject: apiItem.subject,
    description: apiItem.description,
    qty: apiItem.qty,
    amount: apiItem.amount,
    tax: apiItem.tax,
    subtotal: apiItem.subtotal,
  };
}

function transformPaymentRequest(apiPaymentRequest: ApiPaymentRequest): PaymentRequest {
  return {
    id: apiPaymentRequest.id,
    clientId: apiPaymentRequest.client_id,
    serial: apiPaymentRequest.serial,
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
    client: apiPaymentRequest.client ? transformClient(apiPaymentRequest.client) : undefined,
    items: apiPaymentRequest.items?.map(transformItem),
  };
}

function transformToApiFormat(data: CreatePaymentRequestInput) {
  return data;
}

export const paymentRequestsService = {
  async getAll(): Promise<PaymentRequest[]> {
    const response = await apiService.get<{ data: { data: ApiPaymentRequest[] } }>('/finance/payment-requests');
    return response.data.data.map(transformPaymentRequest);
  },

  async getById(id: number): Promise<any> {
    const response = await apiService.get<{ data: ApiPaymentRequest }>(`/finance/payment-requests/${id}`);
    const paymentRequest = response.data;
    
    // Transform to form format
    return {
      clientName: paymentRequest.client_id,
      serial: paymentRequest.serial || '',
      date: new Date(paymentRequest.date),
      dueDate: new Date(paymentRequest.due_date),
      paymentType: paymentRequest.payment_type || '',
      projectName: paymentRequest.project_name || '',
      description: paymentRequest.description || '',
      subtotal: parseFloat(paymentRequest.subtotal || '0'),
      tax: parseFloat(paymentRequest.tax || '0'),
      discountAmount: parseFloat(paymentRequest.discount_amount || '0'),
      discountType: paymentRequest.discount_type || 'fixed',
      totalAmount: parseFloat(paymentRequest.total_amount),
      currency: paymentRequest.currency,
      saleAgent: paymentRequest.sale_agent || '',
      notes: paymentRequest.notes || '',
      status: paymentRequest.status,
      items: paymentRequest.items || [],
    };
  },

  async getDetailedById(id: number): Promise<PaymentRequest> {
    const response = await apiService.get<{ data: ApiPaymentRequest }>(`/finance/payment-requests/${id}`);
    return transformPaymentRequest(response.data);
  },

  async create(data: CreatePaymentRequestInput): Promise<PaymentRequest> {
    const apiData = transformToApiFormat(data);
    const response = await apiService.post<{ data: ApiPaymentRequest }>('/finance/payment-requests', apiData);
    return transformPaymentRequest(response.data);
  },

  async update(id: number, data: CreatePaymentRequestInput): Promise<PaymentRequest> {
    const apiData = transformToApiFormat(data);
    const response = await apiService.put<{ data: ApiPaymentRequest }>(`/finance/payment-requests/${id}`, apiData);
    return transformPaymentRequest(response.data);
  },

  async delete(id: number): Promise<void> {
    await apiService.delete(`/finance/payment-requests/${id}`);
  },
};

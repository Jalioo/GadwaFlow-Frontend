import { apiService } from './api.service';

export interface Invoice {
  id: number;
  serial: string;
  clientId: number;
  clientName: string;
  email: string;
  avatar?: string;
  dueDate: string;
  date: string;
  amount: string;
  currency: string;
  status: string;
  paymentMethod: string;
  createdAt: string;
}

export interface ApiInvoice {
  id: number;
  serial: string;
  client_id: number;
  due_date: string;
  date: string;
  total_amount: string;
  currency: string;
  status: string;
  payment_method: string;
  created_at: string;
  client: {
    id: number;
    name: string;
    email: string;
  };
}

export interface InvoicesApiResponse {
  success: boolean;
  message: string;
  data: {
    current_page: number;
    data: ApiInvoice[];
    total?: number;
  };
}

export interface InvoiceResponse {
  data: Invoice;
}

export interface DetailedInvoiceItem {
  id: number;
  invoice_id: number;
  subject: string;
  description: string;
  qty: string;
  amount: string;
  tax: string | null;
  subtotal: string;
}

export interface DetailedApiInvoice {
  id: number;
  serial: string;
  client_id: number;
  date: string;
  due_date: string;
  payment_method: string;
  delivery_address: string;
  subtotal: string;
  tax: string;
  discount_amount: string;
  discount_type: 'fixed' | 'percentage';
  total_amount: string;
  currency: string;
  notes: string;
  status: string;
  created_at: string;
  client: {
    id: number;
    name: string;
    email: string;
  };
  items: DetailedInvoiceItem[];
}

export interface DetailedInvoiceResponse {
  success: boolean;
  message: string;
  data: DetailedApiInvoice;
}

export interface CreateInvoiceInput {
  client_id: number;
  date: string;
  due_date: string;
  payment_method: string;
  delivery_address?: string;
  items: {
    subject: string;
    description: string;
    qty: number;
    amount: number;
  }[];
  tax?: number;
  discount_amount?: number;
  discount_type?: 'fixed' | 'percentage';
  currency: string;
  notes?: string;
  status: string;
}

class InvoicesService {
  private transformInvoice(apiInvoice: ApiInvoice): Invoice {
    return {
      id: apiInvoice.id,
      serial: apiInvoice.serial,
      clientId: apiInvoice.client.id,
      clientName: apiInvoice.client.name,
      email: apiInvoice.client.email,
      dueDate: apiInvoice.due_date,
      date: apiInvoice.date,
      amount: apiInvoice.total_amount,
      currency: apiInvoice.currency,
      status: apiInvoice.status,
      paymentMethod: apiInvoice.payment_method,
      createdAt: apiInvoice.created_at,
    };
  }

  async getAll(): Promise<Invoice[]> {
    const response = await apiService.get<InvoicesApiResponse>('/finance/invoices');
    
    // Get the data array from the paginated response
    const invoicesArray = response.data.data;
    
    // Transform each invoice to match the expected format
    return invoicesArray.map(invoice => this.transformInvoice(invoice));
  }

  async getById(id: number | string): Promise<any> {
    const response = await apiService.get<DetailedInvoiceResponse>(`/finance/invoices/${id}`);
    const invoice = response.data;
    
    // Transform to form format
    return {
      clientName: invoice.client_id,
      clientAddress: invoice.delivery_address,
      paymentMethod: invoice.payment_method,
      notes: invoice.notes,
      date: new Date(invoice.date),
      dueDate: new Date(invoice.due_date),
      status: invoice.status,
      currency: invoice.currency,
      discount: parseFloat(invoice.discount_amount),
      discount_type: invoice.discount_type,
      taxes: parseFloat(invoice.tax),
      items: invoice.items.map(item => ({
        item: item.subject,
        description: item.description,
        quantity: parseFloat(item.qty),
        price: parseFloat(item.amount),
      })),
    };
  }

  async getDetailedById(id: number | string): Promise<any> {
    const response = await apiService.get<DetailedInvoiceResponse>(`/finance/invoices/${id}`);
    return response.data;
  }

  async create(data: CreateInvoiceInput): Promise<any> {
    const response = await apiService.post<any>('/finance/invoices', data);
    return response;
  }

  async update(id: number | string, data: CreateInvoiceInput): Promise<any> {
    const response = await apiService.put<any>(`/finance/invoices/${id}`, data);
    return response;
  }

  async delete(id: number): Promise<void> {
    await apiService.delete(`/finance/invoices/${id}`);
  }
}

export const invoicesService = new InvoicesService();

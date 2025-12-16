import { apiService } from './api.service';

// API Response Types (snake_case from Laravel)
export interface ApiContract {
  id: number;
  client_id: number;
  proposal_id: number | null;
  serial: string;
  subject: string;
  description: string;
  type: string;
  start_date: string;
  end_date: string;
  auto_renew: number;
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
    phone: string;
    email: string;
    type: string;
    tax_number: string;
    currency: string;
    created_by: number;
    status: string;
    created_at: string | null;
    updated_at: string;
  };
}

// UI Types (camelCase)
export interface Contract {
  id: number;
  clientId: number;
  proposalId: number | null;
  serial: string;
  subject: string;
  description: string;
  type: string;
  startDate: string;
  endDate: string;
  autoRenew: number;
  totalAmount: string;
  currency: string;
  saleAgent: string;
  notes: string;
  createdBy: number;
  status: string;
  createdAt: string;
  updatedAt: string;
  client?: {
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
  };
}

// Form Input Type
export interface CreateContractInput {
  client_id: number;
  proposal_id?: number | null;
  serial?: string;
  subject?: string;
  description?: string;
  type?: string;
  start_date: string; 
  end_date: string;
  total_amount: number;
  currency: string;
  notes?: string;
  status: string;
}

// Transform API response to UI format
function transformContract(apiContract: ApiContract): Contract {
  return {
    id: apiContract.id,
    clientId: apiContract.client_id,
    proposalId: apiContract.proposal_id,
    serial: apiContract.serial,
    subject: apiContract.subject,
    description: apiContract.description,
    type: apiContract.type,
    startDate: apiContract.start_date,
    endDate: apiContract.end_date,
    autoRenew: apiContract.auto_renew,
    totalAmount: apiContract.total_amount,
    currency: apiContract.currency,
    saleAgent: apiContract.sale_agent,
    notes: apiContract.notes,
    createdBy: apiContract.created_by,
    status: apiContract.status,
    createdAt: apiContract.created_at,
    updatedAt: apiContract.updated_at,
    client: apiContract.client ? {
      id: apiContract.client.id,
      name: apiContract.client.name,
      phone: apiContract.client.phone,
      email: apiContract.client.email,
      type: apiContract.client.type,
      taxNumber: apiContract.client.tax_number,
      currency: apiContract.client.currency,
      createdBy: apiContract.client.created_by,
      status: apiContract.client.status,
      createdAt: apiContract.client.created_at,
      updatedAt: apiContract.client.updated_at,
    } : undefined,
  };
}

// Transform form data to API format
function transformToApiFormat(data: CreateContractInput) {
  return data;
}

export const contractsService = {
  async getAll(): Promise<Contract[]> {
    const response = await apiService.get<{ data: { data: ApiContract[] } }>('/finance/contracts');
    return response.data.data.map(transformContract);
  },

  async getById(id: number): Promise<any> {
    const response = await apiService.get<{ data: ApiContract }>(`/finance/contracts/${id}`);
    const contract = response.data;
    
    // Transform to form format
    return {
      clientName: contract.client_id,
      subject: contract.subject || '',
      description: contract.description || '',
      type: contract.type || '',
      startDate: new Date(contract.start_date),
      endDate: new Date(contract.end_date),
      totalAmount: parseFloat(contract.total_amount),
      currency: contract.currency,
      notes: contract.notes || '',
      status: contract.status,
      
    };
  },

  async getDetailedById(id: number): Promise<Contract> {
    const response = await apiService.get<{ data: ApiContract }>(`/finance/contracts/${id}`);
    return transformContract(response.data);
  },

  async create(data: CreateContractInput): Promise<Contract> {
    const apiData = transformToApiFormat(data);
    const response = await apiService.post<{ data: ApiContract }>('/finance/contracts', apiData);
    return transformContract(response.data);
  },

  async update(id: number, data: CreateContractInput): Promise<Contract> {
    const apiData = transformToApiFormat(data);
    const response = await apiService.put<{ data: ApiContract }>(`/finance/contracts/${id}`, apiData);
    return transformContract(response.data);
  },

  async delete(id: number): Promise<void> {
    await apiService.delete(`/finance/contracts/${id}`);
  },
};

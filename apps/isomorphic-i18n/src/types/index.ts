import type { CouponType } from "@/config/enums";

export interface Coupon {
  id: string;
  name: string;
  type: CouponType;
  slug: string;
  amount?: string;
  code?: string;
}

export interface Address {
  customerName?: string;
  phoneNumber?: string;
  country?: string;
  state?: string;
  city?: string;
  zip?: string;
  street?: string;
}

export interface GoogleMapLocation {
  lat?: number;
  lng?: number;
  street_number?: string;
  route?: string;
  street_address?: string;
  city?: string;
  state?: string;
  country?: string;
  zip?: string;
  formattedAddress?: string;
}

export interface ProductColor {
  name?: string;
  code?: string;
}

export interface CartItem {
  id: number;
  name: string;
  slug?: string;
  description?: string;
  image: string;
  color?: ProductColor | null;
  price: number;
  salePrice?: number;
  quantity: number;
  size: number;
  stock?: number;
  discount?: number;
}

export interface Product {
  id: number;
  slug?: string;
  title: string;
  description?: string;
  price: number;
  sale_price?: number;
  thumbnail: string;
  colors?: ProductColor[];
  sizes?: number[];
}

export interface PosProduct {
  id: number;
  name: string;
  description: string;
  image: string;
  price: number;
  salePrice: number;
  quantity: number;
  size: number;
  discount?: number;
}
export interface CalendarEvent {
  id?: string;
  start: Date;
  end: Date;
  allDay?: boolean;
  title: string;
  description?: string;
  location?: string;
}

export interface FlightingCardProps {
  id: number;
  image: string;
  title: string;
  price: string;
  meta?: {
    model: string;
    hours: string;
    stop: string;
  };
  class: string;
  bucket: {
    luggage?: string;
    bag?: string;
  };
  airlines?: string;
  routes?: {
    arrivalDate: Date | string;
    arrivalTime: Date | string;
    departureDate: Date | string;
    departureTime: Date | string;
    departureCityCode: string;
    departureCity: string;
    departureTerminal: string;
    arrivalCityCode: string;
    arrivalCity: string;
    arrivalTerminal: string;
    layover: {
      layoverCityCode: string;
      layoverCity: string;
      layoverTerminal: string;
      layoverTime: string;
    }[];
  };
  cheapest?: boolean;
  best?: boolean;
  quickest?: boolean;
}
///////////////////////////////////////////////////////////////////////////
export type User = {
  id: number;
  name: string;
  phone: string;
  email: string;
  type: string;
  currency: string;
  status: string;
};

export type Invoice = {
  id: number;
  clientId: number;
  clientName: string;
  serial: string;
  dueDate: string;
  amount: string;
  currency: string;
  paymentMethod: string;
  status: string;
};


export const ClientSTATUSES = [
  {
    value: 'active',
    label: 'Active',
  },
  {
    value: 'disabled',
    label: 'Disabled',
  },
]
export const currencyOptions = [
  { label: "Egyptian Pound (EGP)", value: "EGP" },
  { label: "US Dollar (USD)", value: "USD" },
  { label: "Euro (EUR)", value: "EUR" },
  { label: "British Pound (GBP)", value: "GBP" },
  { label: "Canadian Dollar (CAD)", value: "CAD" },
  { label: "Australian Dollar (AUD)", value: "AUD" },
  { label: "Swiss Franc (CHF)", value: "CHF" },
  { label: "Japanese Yen (JPY)", value: "JPY" },
  { label: "Chinese Yuan (CNY)", value: "CNY" },
  { label: "Saudi Riyal (SAR)", value: "SAR" },
  { label: "United Arab Emirates Dirham (AED)", value: "AED" },
  { label: "Kuwaiti Dinar (KWD)", value: "KWD" },
  { label: "Qatari Riyal (QAR)", value: "QAR" },
  { label: "Norwegian Krone (NOK)", value: "NOK" },
  { label: "Swedish Krona (SEK)", value: "SEK" },
  { label: "Danish Krone (DKK)", value: "DKK" },
  { label: "Indian Rupee (INR)", value: "INR" },
  { label: "Turkish Lira (TRY)", value: "TRY" },
  { label: "South African Rand (ZAR)", value: "ZAR" },
];

export const paymentMethodOptions = [
  {
    value: 'bank_transaction',
    label: 'Bank Transaction',
  },
  {
    value: 'cash',
    label: 'Cash',
  },
  {
    value: 'bank_check',
    label: 'Bank Check',
  }
]


export const InvoiceSTATUSES = [
  {
    value: 'paid',
    label: 'Paid',
  },
  {
    value: 'partial',
    label: 'Partial',
  },
  {
    value: 'sent',
    label: 'Sent',
  },

  {
    value: 'draft',
    label: 'Draft',
  },
  {
    value: 'overdue',
    label: 'Overdue',
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
  },
];

export const ContractSTATUSES = [
  {
    value: 'active',
    label: 'Active',
  },
  {
    value: 'sent',
    label: 'Sent',
  },

  {
    value: 'draft',
    label: 'Draft',
  },
  {
    value: 'expired',
    label: 'Expired',
  },
  {
    value: 'terminated',
    label: 'Terminated',
  },
];

export const PaymentRequestSTATUSES =[
  {
    value:'draft',
    label: 'Draft',
  },
  {
    value: 'sent',
    label: 'Sent',
  },
  {
    value: 'paid',
    label: 'Paid',
  },
  {
    value: 'cancelled',
    label: 'Cancelled',
  },
]

export const paymentRequestOptions= [
  {
    value: 'advance',
    label: 'Advance',
  },
  {
    value: 'deposit',
    label: 'Deposit',
  },
  {
    value: 'milestone',
    label: 'Milestone',
  },
  {
    value: 'full',
    label: 'Full',
  }
]



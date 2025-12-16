export type User = {
  id: number;
  name: string;
  phone: string;
  email: string;
  type: string;
  currency: string;
  status: string;
};

export const STATUSES = {
  Active: 'active',
  Disabled: 'disabled',
} as const;

export const usersData: User[] = [
  {
    id: 1,
    name: 'ABC Corion',
    phone: '+123456890',
    email: 'contct@abccrp.com',
    type: 'company',
    currency: 'USD',
    status: 'disabled',
  },
  {
    id: 2,
    name: 'XYZ Corporation',
    phone: '+0987654321',
    email: 'contact@xyzcorp.com',
    type: 'company',
    currency: 'EUR',
    status: 'active',
  },
  {
    id: 3,
    name: 'Tech Solutions Ltd',
    phone: '+44-20-1234-5678',
    email: 'info@techsolutions.uk',
    type: 'company',
    currency: 'GBP',
    status: 'disabled',
  },
  {
    id: 4,
    name: 'Global Industries',
    phone: '+0987654321',
    email: 'info@globalind.com',
    type: 'company',
    currency: 'EUR',
    status: 'disabled',
  },
  {
    id: 5,
    name: 'Bright Future Co',
    phone: '+44-20-1234-5678',
    email: 'contact@brightfuture.com',
    type: 'company',
    currency: 'GBP',
    status: 'active',
  },
  {
    id: 6,
    name: 'Innovation Labs',
    phone: '+0987654321',
    email: 'hello@innovlabs.com',
    type: 'company',
    currency: 'EUR',
    status: 'active',
  },
  {
    id: 7,
    name: 'Digital Dynamics',
    phone: '+44-20-1234-5678',
    email: 'info@digitaldyn.com',
    type: 'company',
    currency: 'GBP',
    status: 'active',
  },
  {
    id: 8,
    name: 'Prime Solutions',
    phone: '+0987654321',
    email: 'contact@primesol.com',
    type: 'company',
    currency: 'EUR',
    status: 'active',
  },
  {
    id: 9,
    name: 'Elite Enterprises',
    phone: '+44-20-1234-5678',
    email: 'info@eliteent.com',
    type: 'company',
    currency: 'GBP',
    status: 'active',
  },
  {
    id: 10,
    name: 'Summit Partners',
    phone: '+0987654321',
    email: 'hello@summitpart.com',
    type: 'company',
    currency: 'EUR',
    status: 'active',
  },
  {
    id: 11,
    name: 'Nexus Group',
    phone: '+44-20-1234-5678',
    email: 'contact@nexusgrp.com',
    type: 'company',
    currency: 'GBP',
    status: 'active',
  },
  {
    id: 12,
    name: 'Apex Technologies',
    phone: '+0987654321',
    email: 'info@apextech.com',
    type: 'company',
    currency: 'EUR',
    status: 'active',
  },
  {
    id: 13,
    name: 'Quantum Systems',
    phone: '+44-20-1234-5678',
    email: 'contact@quantumsys.com',
    type: 'company',
    currency: 'GBP',
    status: 'active',
  },
];

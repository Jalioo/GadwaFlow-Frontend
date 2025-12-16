export const CART_KEY = 'Gadwa-cart';
export const POS_CART_KEY = 'Gadwa-pos-cart';
export const DUMMY_ID = 'FC6723757651DB74';
export const CHECKOUT = 'Gadwa-checkout';
export const CURRENCY_CODE = 'USD';
export const LOCALE = 'en';
export const API_BASE_URL = 'http://localhost:8000/api';
export const CURRENCY_OPTIONS = {
  formation: 'en-US',
  fractions: 2,
};

export const ROW_PER_PAGE_OPTIONS = [
  {
    value: 5,
    name: '5',
  },
  {
    value: 10,
    name: '10',
  },
  {
    value: 15,
    name: '15',
  },
  {
    value: 20,
    name: '20',
  },
];

export const ROLES = {
  Administrator: 'Administrator',
  Manager: 'Manager',
  Sales: 'Sales',
  Support: 'Support',
  Developer: 'Developer',
  HRD: 'HR Department',
  RestrictedUser: 'Restricted User',
  Customer: 'Customer',
} as const;

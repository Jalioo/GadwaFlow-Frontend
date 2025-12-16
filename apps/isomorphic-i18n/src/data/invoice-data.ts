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

export const invoiceData = [
{
    id: 1,
    clientId: 101,
    clientName: "Ahmed Mostafa",
    serial: "INV-2025001",
    dueDate: "2025-01-18T13:24:00.760Z",
    amount: "5000",
    currency: "USD",
    paymentMethod: "Credit Card",
    status: "Paid",
  },
  {
    id: 2,
    clientId: 102,
    clientName: "Sara Mahmoud",
    serial: "INV-2025002",
    dueDate: "2025-02-10T10:00:00.000Z",
    amount: "850",
    currency: "EUR",
    paymentMethod: "Bank Transfer",
    status: "Partial",
  },
  {
    id: 3,
    clientId: 103,
    clientName: "John Carter",
    serial: "INV-2025003",
    dueDate: "2025-03-05T18:30:00.000Z",
    amount: "560",
    currency: "USD",
    paymentMethod: "Cash",
    status: "Cancelled",
  },
  {
    id: 4,
    clientId: 104,
    clientName: "Mariam Adel",
    serial: "INV-2025004",
    dueDate: "2025-04-22T09:15:00.000Z",
    amount: "940.75",
    currency: "EGP",
    paymentMethod: "Credit Card",
    status: "Draft",
  },
  {
    id: 5,
    clientId: 105,
    clientName: "Michael Smith",
    serial: "INV-2025005",
    dueDate: "2025-05-30T20:10:00.000Z",
    amount: "310",
    currency: "USD",
    paymentMethod: "PayPal",
    status: "Sent",
  },
    {
    id: 6,
    clientId: 105,
    clientName: "Hussain Ali",
    serial: "INV-2024005",
    dueDate: "2024-05-30T20:10:00.000Z",
    amount: "510",
    currency: "EGP",
    paymentMethod: "PayPal",
    status: "Overdue",
  },
];

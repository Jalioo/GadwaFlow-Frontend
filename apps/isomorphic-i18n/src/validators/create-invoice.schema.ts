import { z } from 'zod';
import { messages } from '@/config/messages';

export const invoiceFormSchema = z.object({


  clientName: z.number().min(1, { message: messages.nameIsRequired }),
  clientAddress: z.string().optional(),
  paymentMethod: z.enum(['bank_transaction', 'cash', 'bank_check']).optional(),
  notes: z.string().max(1000, { message: messages.notesMaxLength }).optional(),

  createDate: z.date({
    required_error: messages.createDateIsRequired,
  }),
  dueDate: z.date({
    required_error: messages.dueDateIsRequired,
  }),
  status: z.string({
    required_error: messages.statusIsRequired,
  }),
  currency: z.string({
    required_error: messages.currencyIsRequired,
  }),
  discount: z.coerce.number().optional(),
  discount_type: z.enum(['fixed', 'percentage']).optional(),
  taxes: z.coerce.number().optional(),
  items: z.array(
    z.object({
      item: z.string().min(1, { message: messages.itemNameIsRequired }),
      description: z.string().min(1, { message: messages.itemDescIsRequired }),
      quantity: z.coerce
        .number()
        .min(1, { message: messages.itemQtyIsRequired }),
      price: z.coerce
        .number()
        .min(1, { message: messages.itemPriceIsRequired }),
    })
  ),
}).refine(
  (data) => data.dueDate > data.createDate,
  {
    message: "Due date must be after create date",
    path: ["dueDate"],
  }
);

// generate form types from zod validation schema
export type InvoiceFormInput = z.infer<typeof invoiceFormSchema>;

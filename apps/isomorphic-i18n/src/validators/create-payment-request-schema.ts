import { z } from 'zod';
import { messages } from '@/config/messages';
import { describe } from 'node:test';

export const paymentRequestFormSchema = z.object({


  clientName: z.number().min(1, { message: messages.nameIsRequired }),
  // clientAddress: z.string().optional(),
  paymentType: z.string().optional(),
  projectName: z.string().max(255, { message: messages.projectNameMaxLength }).optional(),
  description: z.string().max(1000, { message: messages.descriptionMaxLength }).optional(),
  notes: z.string().max(1000, { message: messages.notesMaxLength }).optional(),
  date: z.date({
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
  discountAmount: z.coerce.number().optional(),
  discountType: z.enum(['fixed', 'percentage']).optional(),
  tax: z.coerce.number().optional(),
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
  (data) => data.dueDate > data.date,
  {
    message: "Due date must be after create date",
    path: ["dueDate"],
  }
);

// generate form types from zod validation schema
export type PaymentRequestFormInput = z.infer<typeof paymentRequestFormSchema>;

import { z } from 'zod';
import { messages } from '@/config/messages';

export const contractFormSchema = z.object({


  clientName: z.number().min(1, { message: messages.nameIsRequired }),
  subject: z.string().max(255).optional(),
  description: z.string().max(5000).optional(),
  type: z.string().max(255).optional(),
  startDate: z.date({
    required_error: messages.startDateIsRequired,
  }),
  endDate: z.date({
    required_error: messages.endDateIsRequired,
  }),
  totalAmount: z.coerce
    .number({ invalid_type_error: messages.totalAmountIsRequired })
    .min(0, { message: messages.totalAmountIsRequired }),
  currency: z.string({
    required_error: messages.currencyIsRequired,
  }),
  notes: z.string().max(1000, { message: messages.notesMaxLength }).optional(),


  status: z.string({
    required_error: messages.statusIsRequired,
  }).max(10),  
}).refine(
  (data) => data.endDate > data.startDate,
  {
    message: "End date must be after start date",
    path: ["endDate"],
  }
);

// generate form types from zod validation schema
export type ContractFormInput = z.infer<typeof contractFormSchema>;

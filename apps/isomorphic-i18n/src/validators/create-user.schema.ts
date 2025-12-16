import { z } from 'zod';
import { messages } from '@/config/messages';
import { validateEmail } from './common-rules';

// form zod validation schema
export const createUserSchema = z.object({
  name: z.string().min(1, { message: 'Name is required' }),
  email: validateEmail,
  phone: z.string(),
  type: z.enum(['company', 'individual'], { message: 'Type is required' }),
  tax_number: z.string(),
  currency: z.string().min(1, { message: 'Currency is required' }).max(3, { message: 'Currency must be a 3-letter code' }),
  status: z.enum(['active', 'disabled'], { message: messages.statusIsRequired }),
});

// generate form types from zod validation schema
export type CreateUserInput = z.infer<typeof createUserSchema>;

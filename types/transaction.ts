import { z } from 'zod';

export const TransactionTypeSchema = z.enum(['income', 'expense']);

export const TransactionCategorySchema = z.enum([
  'Food',
  'Transport',
  'Salary',
  'Shopping',
  'Bills',
  'Entertainment',
  'Healthcare',
  'Other',
]);

export const TransactionSchema = z.object({
  id: z.string().uuid().optional(),
  user_id: z.string().uuid(),
  amount: z.number().positive('Amount must be positive'),
  description: z.string().nullable().optional(),
  category: TransactionCategorySchema,
  type: TransactionTypeSchema,
  created_at: z.string().datetime().optional(),
  updated_at: z.string().datetime().optional(),
});

export const CreateTransactionSchema = TransactionSchema.omit({
  id: true,
  created_at: true,
  updated_at: true,
});

export const UpdateTransactionSchema = CreateTransactionSchema.partial();

export type Transaction = z.infer<typeof TransactionSchema>;
export type CreateTransaction = z.infer<typeof CreateTransactionSchema>;
export type UpdateTransaction = z.infer<typeof UpdateTransactionSchema>;
export type TransactionType = z.infer<typeof TransactionTypeSchema>;
export type TransactionCategory = z.infer<typeof TransactionCategorySchema>;

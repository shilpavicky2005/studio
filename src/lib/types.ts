import { z } from 'zod';

export const FdCalculatorSchema = z.object({
  principal: z.coerce.number().min(1, { message: 'Principal must be at least 1.' }),
  rate: z.coerce.number().min(0.1, { message: 'Interest rate must be positive.' }).max(50, { message: 'Interest rate seems too high.' }),
  years: z.coerce.number().min(0, { message: 'Years must be a positive number.' }).max(100, {message: 'Period is too long.'}),
  compoundingFrequency: z.enum(['1', '2', '4', '12']), // Annually, Half-yearly, Quarterly, Monthly
});

export type FdCalculatorFormValues = z.infer<typeof FdCalculatorSchema>;

export const AiAdvisorSchema = z.object({
  fdAmount: z.coerce.number().min(1, { message: 'Amount must be at least 1.' }),
  currentInterestRate: z.coerce.number().min(0.1, { message: 'Interest rate must be positive.' }).max(50, { message: 'Interest rate seems too high.' }),
});

export type AiAdvisorFormValues = z.infer<typeof AiAdvisorSchema>;

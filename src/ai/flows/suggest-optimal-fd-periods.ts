'use server';

/**
 * @fileOverview An AI agent that suggests optimal FD periods based on current interest rates.
 *
 * - suggestOptimalFdPeriods - A function that suggests optimal FD periods.
 * - SuggestOptimalFdPeriodsInput - The input type for the suggestOptimalFdPeriods function.
 * - SuggestOptimalFdPeriodsOutput - The return type for the suggestOptimalFdPeriods function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalFdPeriodsInputSchema = z.object({
  fdAmount: z.number().describe('The amount of money to invest in the FD.'),
  currentInterestRate: z
    .number()
    .describe('The current interest rate offered for FDs.'),
});
export type SuggestOptimalFdPeriodsInput = z.infer<
  typeof SuggestOptimalFdPeriodsInputSchema
>;

const SuggestOptimalFdPeriodsOutputSchema = z.object({
  optimalFdPeriods: z
    .string()
    .describe(
      'A suggestion for the optimal FD periods based on the current interest rates. Suggest at least three different periods with different amounts.'
    ),
  analysis: z
    .string()
    .describe(
      'An analysis of the current interest rates and why the suggested FD periods are optimal.'
    ),
});
export type SuggestOptimalFdPeriodsOutput = z.infer<
  typeof SuggestOptimalFdPeriodsOutputSchema
>;

export async function suggestOptimalFdPeriods(
  input: SuggestOptimalFdPeriodsInput
): Promise<SuggestOptimalFdPeriodsOutput> {
  return suggestOptimalFdPeriodsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalFdPeriodsPrompt',
  input: {schema: SuggestOptimalFdPeriodsInputSchema},
  output: {schema: SuggestOptimalFdPeriodsOutputSchema},
  prompt: `You are a financial advisor specializing in fixed deposits (FDs).

  Based on the current interest rate of {{{currentInterestRate}}}% and the FD amount of {{{fdAmount}}},
  suggest optimal FD periods to the user.

  Provide an analysis of the current interest rates and why the suggested FD periods are optimal.
  Suggest at least three different periods. Vary the FD amount for each period.
  Speak directly to the user using a conversational tone.
  For the suggested FD periods, be as accurate as possible, specifying the period in months.
  Your suggestions and analysis should always be based on the current interest rate, and the amount invested.
  Make sure the periods and amounts are reasonable for the average person.
  Make sure the amounts are in US dollars.
  Do not suggest periods less than 6 months, or greater than 10 years.
  Always answer in complete sentences, do not use bulleted lists, or shorthand.
  Always be polite and helpful to the user, and do not act as if you are an AI chatbot.
  Do not make up any information, or provide investment advice that is not based on the input provided.`,
});

const suggestOptimalFdPeriodsFlow = ai.defineFlow(
  {
    name: 'suggestOptimalFdPeriodsFlow',
    inputSchema: SuggestOptimalFdPeriodsInputSchema,
    outputSchema: SuggestOptimalFdPeriodsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

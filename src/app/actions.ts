'use server';

import { suggestOptimalFdPeriods, type SuggestOptimalFdPeriodsInput } from '@/ai/flows/suggest-optimal-fd-periods';

export async function getAiSuggestions(input: SuggestOptimalFdPeriodsInput) {
  try {
    const result = await suggestOptimalFdPeriods(input);
    return { success: true, data: result };
  } catch (error) {
    console.error('Error getting AI suggestions:', error);
    return { success: false, error: 'Failed to get suggestions from AI. Please try again.' };
  }
}

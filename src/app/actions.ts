'use server';

import { getHint, type GetHintInput } from '@/ai/flows/tutorial-hints';

export async function getHintAction(input: GetHintInput): Promise<string> {
  try {
    const result = await getHint(input);
    return result.hint;
  } catch (error) {
    console.error('Error getting hint:', error);
    return 'Sorry, I could not fetch a hint right now. Please try again later.';
  }
}

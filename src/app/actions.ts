'use server';

import { getHint, type GetHintInput } from '@/ai/flows/tutorial-hints';

export async function getHintAction(input: GetHintInput): Promise<string> {
  try {
    const result = await getHint(input);
    return result.hint;
  } catch (error) {
    console.error('Error getting hint:', error);
    return 'Maaf, saya tidak dapat mengambil petunjuk saat ini. Silakan coba lagi nanti.';
  }
}

'use server';
/**
 * @fileOverview An AI agent that provides context-aware hints and suggestions to the user while they are completing the puzzle.
 *
 * - getHint - A function that provides context-aware hints and suggestions based on the user's current progress and errors.
 * - GetHintInput - The input type for the getHint function.
 * - GetHintOutput - The return type for the getHint function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GetHintInputSchema = z.object({
  puzzleState: z
    .string()
    .describe('Keadaan teka-teki saat ini, direpresentasikan sebagai string.'),
  errorMessages: z
    .array(z.string())
    .describe(
      'Daftar pesan kesalahan yang ditemui pengguna saat mencoba menyelesaikan teka-teki.'
    ),
  previousHints: z
    .array(z.string())
    .describe(
      'Daftar petunjuk yang sudah diberikan kepada pengguna. Ini harus diperhitungkan agar model tidak mengulangi petunjuk sebelumnya.'
    ),
});
export type GetHintInput = z.infer<typeof GetHintInputSchema>;

const GetHintOutputSchema = z.object({
  hint: z.string().describe('Petunjuk atau saran yang sadar konteks untuk pengguna.'),
});
export type GetHintOutput = z.infer<typeof GetHintOutputSchema>;

export async function getHint(input: GetHintInput): Promise<GetHintOutput> {
  return getHintFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getHintPrompt',
  input: {schema: GetHintInputSchema},
  output: {schema: GetHintOutputSchema},
  prompt: `Anda adalah asisten bertenaga AI dalam game teka-teki coding, yang dirancang untuk memberikan petunjuk yang membantu dan tidak berulang kepada pengguna yang buntu. Pertimbangkan keadaan teka-teki pengguna saat ini, setiap kesalahan yang mereka temui, dan petunjuk yang sebelumnya telah Anda berikan.

Keadaan Teka-teki: {{{puzzleState}}}
Kesalahan: {{#if errorMessages}}{{#each errorMessages}}- {{{this}}}{{/each}}{{else}}Tidak ada kesalahan{{/if}}
Petunjuk Sebelumnya: {{#if previousHints}}{{#each previousHints}}- {{{this}}}{{/each}}{{else}}Tidak ada petunjuk sebelumnya{{/if}}

Berdasarkan informasi ini, berikan satu petunjuk yang jelas dan dapat ditindaklanjuti untuk membantu pengguna maju. Fokus pada aspek spesifik dari teka-teki dan hindari memberikan solusi secara langsung.

Petunjuk:`,
});

const getHintFlow = ai.defineFlow(
  {
    name: 'getHintFlow',
    inputSchema: GetHintInputSchema,
    outputSchema: GetHintOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

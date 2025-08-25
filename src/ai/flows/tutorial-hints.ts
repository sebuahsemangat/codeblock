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
    .describe('The current state of the puzzle, represented as a string.'),
  errorMessages: z
    .array(z.string())
    .describe(
      'A list of error messages encountered by the user while attempting to solve the puzzle.'
    ),
  previousHints: z
    .array(z.string())
    .describe(
      'A list of hints that have already been provided to the user. This should be taken into account so the model does not repeat previous hints.'
    ),
});
export type GetHintInput = z.infer<typeof GetHintInputSchema>;

const GetHintOutputSchema = z.object({
  hint: z.string().describe('A context-aware hint or suggestion for the user.'),
});
export type GetHintOutput = z.infer<typeof GetHintOutputSchema>;

export async function getHint(input: GetHintInput): Promise<GetHintOutput> {
  return getHintFlow(input);
}

const prompt = ai.definePrompt({
  name: 'getHintPrompt',
  input: {schema: GetHintInputSchema},
  output: {schema: GetHintOutputSchema},
  prompt: `You are an AI-powered assistant in a coding puzzle game, designed to provide helpful and non-repeating hints to users who are stuck.  Consider the user's current puzzle state, any errors they have encountered, and hints you have previously provided.

Puzzle State: {{{puzzleState}}}
Errors: {{#if errorMessages}}{{#each errorMessages}}- {{{this}}}{{/each}}{{else}}No errors{{/if}}
Previous Hints: {{#if previousHints}}{{#each previousHints}}- {{{this}}}{{/each}}{{else}}No previous hints{{/if}}

Based on this information, provide a single, clear, and actionable hint to help the user progress. Focus on a specific aspect of the puzzle and avoid giving away the solution directly.

Hint:`,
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

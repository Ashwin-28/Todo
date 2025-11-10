'use server';

/**
 * @fileOverview Task category suggestion AI agent.
 *
 * - suggestTaskCategories - A function that suggests task categories based on the task description.
 * - SuggestTaskCategoriesInput - The input type for the suggestTaskCategories function.
 * - SuggestTaskCategoriesOutput - The return type for the suggestTaskCategories function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTaskCategoriesInputSchema = z.object({
  title: z.string().describe('The title of the task.'),
  description: z.string().describe('The description of the task.'),
});
export type SuggestTaskCategoriesInput = z.infer<typeof SuggestTaskCategoriesInputSchema>;

const SuggestTaskCategoriesOutputSchema = z.object({
  categories: z
    .array(z.string())
    .describe('An array of suggested categories for the task.'),
});
export type SuggestTaskCategoriesOutput = z.infer<typeof SuggestTaskCategoriesOutputSchema>;

export async function suggestTaskCategories(input: SuggestTaskCategoriesInput): Promise<SuggestTaskCategoriesOutput> {
  return suggestTaskCategoriesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTaskCategoriesPrompt',
  input: {schema: SuggestTaskCategoriesInputSchema},
  output: {schema: SuggestTaskCategoriesOutputSchema},
  prompt: `You are a task categorization expert. Given a task title and description, you will suggest relevant categories for the task.

Task Title: {{{title}}}
Task Description: {{{description}}}

Suggest at least three relevant categories for the task.`,
});

const suggestTaskCategoriesFlow = ai.defineFlow(
  {
    name: 'suggestTaskCategoriesFlow',
    inputSchema: SuggestTaskCategoriesInputSchema,
    outputSchema: SuggestTaskCategoriesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

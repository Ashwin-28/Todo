'use server';
/**
 * @fileOverview Dynamically adjusts task priorities based on user behavior and deadlines.
 *
 * - dynamicallyAdjustTaskPriorities - A function that adjusts task priorities.
 * - AdjustTaskPrioritiesInput - The input type for the dynamicallyAdjustTaskPriorities function.
 * - AdjustTaskPrioritiesOutput - The return type for the dynamicallyAdjustTaskPriorities function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AdjustTaskPrioritiesInputSchema = z.object({
  taskId: z.string().describe('The ID of the task to prioritize.'),
  userBehaviorData: z.string().describe('JSON string containing user behavior data, including task completion history, time spent on tasks, and preferred work times.'),
  deadline: z.string().describe('The deadline for the task, in ISO format.'),
  currentPriority: z.string().describe('The current priority of the task (e.g., High, Medium, Low).'),
});
export type AdjustTaskPrioritiesInput = z.infer<typeof AdjustTaskPrioritiesInputSchema>;

const AdjustTaskPrioritiesOutputSchema = z.object({
  suggestedPriority: z.string().describe('The suggested new priority for the task (e.g., High, Medium, Low).'),
  reasoning: z.string().describe('The AI reasoning behind the priority adjustment suggestion.'),
});
export type AdjustTaskPrioritiesOutput = z.infer<typeof AdjustTaskPrioritiesOutputSchema>;

export async function dynamicallyAdjustTaskPriorities(input: AdjustTaskPrioritiesInput): Promise<AdjustTaskPrioritiesOutput> {
  return dynamicallyAdjustTaskPrioritiesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'adjustTaskPrioritiesPrompt',
  input: {schema: AdjustTaskPrioritiesInputSchema},
  output: {schema: AdjustTaskPrioritiesOutputSchema},
  prompt: `You are an AI assistant designed to dynamically adjust task priorities based on user behavior and deadlines.

You will receive the following information about a task:
- Task ID: {{{taskId}}}
- User Behavior Data: {{{userBehaviorData}}}
- Deadline: {{{deadline}}}
- Current Priority: {{{currentPriority}}}

Analyze this information and suggest a new priority for the task, taking into account the user's past behavior and the task's deadline. Explain your reasoning for the suggested priority adjustment.

Considerations:
- If the user has a history of completing similar tasks ahead of schedule, and the deadline is not imminent, you may suggest a lower priority.
- If the user has a history of procrastinating on similar tasks, or the deadline is approaching quickly, you may suggest a higher priority.
- Take into account current task priority.
- Return the new suggested priority and the reasoning.
`,
});

const dynamicallyAdjustTaskPrioritiesFlow = ai.defineFlow(
  {
    name: 'dynamicallyAdjustTaskPrioritiesFlow',
    inputSchema: AdjustTaskPrioritiesInputSchema,
    outputSchema: AdjustTaskPrioritiesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

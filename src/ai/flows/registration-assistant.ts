'use server';

/**
 * @fileOverview AI chat assistant to guide users through the registration process.
 *
 * - registrationAssistant - A function that provides AI assistance for user registration.
 * - RegistrationAssistantInput - The input type for the registrationAssistant function.
 * - RegistrationAssistantOutput - The return type for the registrationAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RegistrationAssistantInputSchema = z.object({
  question: z
    .string()
    .describe('The user question about the registration process.'),
});
export type RegistrationAssistantInput = z.infer<typeof RegistrationAssistantInputSchema>;

const RegistrationAssistantOutputSchema = z.object({
  answer: z.string().describe('The AI assistant answer to the user question.'),
});
export type RegistrationAssistantOutput = z.infer<typeof RegistrationAssistantOutputSchema>;

export async function registrationAssistant(input: RegistrationAssistantInput): Promise<RegistrationAssistantOutput> {
  return registrationAssistantFlow(input);
}

const registrationAssistantPrompt = ai.definePrompt({
  name: 'registrationAssistantPrompt',
  input: {schema: RegistrationAssistantInputSchema},
  output: {schema: RegistrationAssistantOutputSchema},
  prompt: `You are a helpful AI assistant that guides users through the registration process.

  You should answer user questions about each step of the registration process.

  Question: {{{question}}}`,
});

const registrationAssistantFlow = ai.defineFlow(
  {
    name: 'registrationAssistantFlow',
    inputSchema: RegistrationAssistantInputSchema,
    outputSchema: RegistrationAssistantOutputSchema,
  },
  async input => {
    const {output} = await registrationAssistantPrompt(input);
    return output!;
  }
);

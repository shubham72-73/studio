'use server';
/**
 * @fileOverview A Genkit flow that generates a concise summary of an insurance claim based on provided documents.
 *
 * - generateClaimSummary - A function that orchestrates the claim summary generation process.
 * - GenerateClaimSummaryInput - The input type for the generateClaimSummary function.
 * - GenerateClaimSummaryOutput - The return type for the generateClaimSummary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateClaimSummaryInputSchema = z.object({
  documents: z
    .array(
      z.object({
        name: z.string().describe('The name or type of the document (e.g., "Insurance Claims Form", "Medical Bill").'),
        content: z.string().describe('The full text content of the document.'),
      })
    )
    .describe('An array of claim-related documents, each with a name and its textual content.'),
});
export type GenerateClaimSummaryInput = z.infer<typeof GenerateClaimSummaryInputSchema>;

const GenerateClaimSummaryOutputSchema = z
  .string()
  .describe('A concise summary of the entire insurance claim based on the provided documents.');
export type GenerateClaimSummaryOutput = z.infer<typeof GenerateClaimSummaryOutputSchema>;

export async function generateClaimSummary(
  input: GenerateClaimSummaryInput
): Promise<GenerateClaimSummaryOutput> {
  return generateClaimSummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateClaimSummaryPrompt',
  input: { schema: GenerateClaimSummaryInputSchema },
  output: { schema: GenerateClaimSummaryOutputSchema },
  prompt: `You are an AI assistant specialized in insurance claims processing.
Your task is to read through a series of insurance claim documents and provide a concise summary of the entire claim situation.
Focus on key details such as claimant name, dates, claim type, incident description, and any other critical information that helps understand the overall claim.

--- Documents ---
{{#each documents}}
Document Name: {{{this.name}}}
Document Content:
"""
{{{this.content}}}
"""

{{/each}}
-------------------

Based on the documents above, provide a concise summary of the insurance claim:`,
});

const generateClaimSummaryFlow = ai.defineFlow(
  {
    name: 'generateClaimSummaryFlow',
    inputSchema: GenerateClaimSummaryInputSchema,
    outputSchema: GenerateClaimSummaryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

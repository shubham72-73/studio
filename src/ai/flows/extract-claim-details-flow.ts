'use server';
/**
 * @fileOverview A Genkit flow for extracting key claim details from insurance documents.
 *
 * - extractClaimDetails - A function that handles the extraction of claim details.
 * - ExtractClaimDetailsInput - The input type for the extractClaimDetails function.
 * - ExtractClaimDetailsOutput - The return type for the extractClaimDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractClaimDetailsInputSchema = z.object({
  documentContent: z
    .string()
    .describe('The content of the insurance claim document (e.g., PDF, TXT).'),
});
export type ExtractClaimDetailsInput = z.infer<typeof ExtractClaimDetailsInputSchema>;

const ExtractClaimDetailsOutputSchema = z.object({
  claimantName: z.string().describe('The full name of the claimant.').nullable(),
  incidentDate: z
    .string()
    .describe('The date when the incident occurred, in YYYY-MM-DD format.')
    .nullable(),
  claimDate: z
    .string()
    .describe('The date when the claim was filed, in YYYY-MM-DD format.')
    .nullable(),
  claimType: z.string().describe('The type of the claim (e.g., auto, medical, property).').nullable(),
  incidentDescription: z.string().describe('A summary of the incident as described in the document.').nullable(),
});
export type ExtractClaimDetailsOutput = z.infer<typeof ExtractClaimDetailsOutputSchema>;

export async function extractClaimDetails(
  input: ExtractClaimDetailsInput
): Promise<ExtractClaimDetailsOutput> {
  return extractClaimDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractClaimDetailsPrompt',
  input: {schema: ExtractClaimDetailsInputSchema},
  output: {schema: ExtractClaimDetailsOutputSchema},
  prompt: `You are an AI assistant specialized in processing insurance claims.
Your task is to extract key claim details from the provided document content.
Return the extracted information in a JSON format matching the output schema.
If a detail is not found or is ambiguous, return null for that field.
Dates should be extracted in YYYY-MM-DD format.

Document Content:
{{{documentContent}}}`,
});

const extractClaimDetailsFlow = ai.defineFlow(
  {
    name: 'extractClaimDetailsFlow',
    inputSchema: ExtractClaimDetailsInputSchema,
    outputSchema: ExtractClaimDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

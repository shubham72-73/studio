'use server';
/**
 * @fileOverview An AI assistant that analyzes multiple claim documents to detect discrepancies and missing critical information.
 *
 * - detectClaimDiscrepancies - A function that orchestrates the detection of discrepancies and missing information in claim documents.
 * - DetectClaimDiscrepanciesInput - The input type for the detectClaimDiscrepancies function.
 * - DetectClaimDiscrepanciesOutput - The return type for the detectClaimDiscrepancies function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const DocumentInputSchema = z.object({
  type: z.string().describe('The type of the document (e.g., "insurance form", "medical bill", "prescription").'),
  content: z.string().describe('The full text content of the document.'),
});

const DetectClaimDiscrepanciesInputSchema = z.object({
  documents: z.array(DocumentInputSchema).describe('An array of claim-related documents for analysis.'),
});
export type DetectClaimDiscrepanciesInput = z.infer<typeof DetectClaimDiscrepanciesInputSchema>;

const DiscrepancySchema = z.object({
  type: z.enum(['inconsistency', 'contradiction', 'data_mismatch', 'ambiguity']).describe('The type of discrepancy identified.'),
  description: z.string().describe('A concise description of the discrepancy.'),
  documentsInvolved: z.array(z.string()).describe('List of document types where the discrepancy was found (e.g., ["insurance form", "medical bill"]).'),
  details: z.string().describe('Detailed explanation of the discrepancy and its implications.'),
});

const MissingInformationSchema = z.object({
  item: z.string().describe('The piece of critical information that is missing (e.g., "claimant signature", "policy number").'),
  reason: z.string().describe('Why this information is considered missing or critical for the claim.'),
  suggestedSource: z.string().describe('Which document type typically contains this information, if applicable (e.g., "insurance form").'),
});

const DetectClaimDiscrepanciesOutputSchema = z.object({
  discrepancies: z.array(DiscrepancySchema).describe('A list of identified inconsistencies, contradictions, or data mismatches across documents.'),
  missingInformation: z.array(MissingInformationSchema).describe('A list of critical information pieces that are absent from the provided documents.'),
  summaryOfFindings: z.string().describe('A brief overall summary of the AI\'s findings regarding discrepancies and missing information.'),
});
export type DetectClaimDiscrepanciesOutput = z.infer<typeof DetectClaimDiscrepanciesOutputSchema>;

export async function detectClaimDiscrepancies(input: DetectClaimDiscrepanciesInput): Promise<DetectClaimDiscrepanciesOutput> {
  return detectClaimDiscrepanciesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'detectClaimDiscrepanciesPrompt',
  input: { schema: DetectClaimDiscrepanciesInputSchema },
  output: { schema: DetectClaimDiscrepanciesOutputSchema },
  prompt: `You are an expert insurance claims processor specializing in identifying discrepancies and missing critical information across various claim documents. Your task is to thoroughly analyze the provided documents related to an insurance claim and identify any inconsistencies, contradictions, or missing essential details.

Here are the documents for the claim:

{{#each documents}}
--- Document Type: {{{type}}} ---
Content:
{{{content}}}
--- End Document ---
{{/each}}

Based on the analysis of all provided documents, perform the following:
1.  **Identify Discrepancies**: Find any information that contradicts between documents, seems inconsistent, or shows a data mismatch (e.g., different dates for the same event, differing claimant names). For each discrepancy, describe its type (e.g., 'inconsistency', 'contradiction', 'data_mismatch', 'ambiguity'), provide a brief description, list the types of documents involved, and offer a detailed explanation.
2.  **Identify Missing Critical Information**: Determine any essential details typically required for a complete insurance claim that are not present in any of the provided documents (e.g., policy number, claimant signature, specific dates). For each missing item, state what is missing, explain why it's critical, and if applicable, suggest which document type it would normally be found in.
3.  **Provide an Overall Summary**: Offer a brief, high-level summary of your findings regarding both discrepancies and missing information.

Ensure your output strictly adheres to the specified JSON schema.`,
});

const detectClaimDiscrepanciesFlow = ai.defineFlow(
  {
    name: 'detectClaimDiscrepanciesFlow',
    inputSchema: DetectClaimDiscrepanciesInputSchema,
    outputSchema: DetectClaimDiscrepanciesOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

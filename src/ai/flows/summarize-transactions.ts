'use server';

/**
 * @fileOverview Summarizes a list of transactions into a concise summary.
 *
 * - summarizeTransactions - A function that summarizes transactions.
 * - SummarizeTransactionsInput - The input type for the summarizeTransactions function.
 * - SummarizeTransactionsOutput - The return type for the summarizeTransactions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeTransactionsInputSchema = z.object({
  transactions: z.array(
    z.object({
      id: z.string(),
      amount: z.number(),
      currency: z.string(),
      receiver: z.string(),
      chain: z.string(),
      memo: z.string().optional(),
      timestamp: z.string(),
    })
  ).describe('An array of transaction objects to summarize.'),
});
export type SummarizeTransactionsInput = z.infer<typeof SummarizeTransactionsInputSchema>;

const SummarizeTransactionsOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the transactions.'),
});
export type SummarizeTransactionsOutput = z.infer<typeof SummarizeTransactionsOutputSchema>;

export async function summarizeTransactions(
  input: SummarizeTransactionsInput
): Promise<SummarizeTransactionsOutput> {
  return summarizeTransactionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeTransactionsPrompt',
  input: {schema: SummarizeTransactionsInputSchema},
  output: {schema: SummarizeTransactionsOutputSchema},
  prompt: `You are an expert financial summarizer. Please summarize the following transactions into a concise summary.  

Transactions:
{{#each transactions}}
- Amount: {{amount}}, Currency: {{currency}}, Receiver: {{receiver}}, Chain: {{chain}}, Memo: {{memo}}, Timestamp: {{timestamp}}
{{/each}}`,
});

const summarizeTransactionsFlow = ai.defineFlow(
  {
    name: 'summarizeTransactionsFlow',
    inputSchema: SummarizeTransactionsInputSchema,
    outputSchema: SummarizeTransactionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

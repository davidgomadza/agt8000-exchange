'use server';

/**
 * @fileOverview Estimates network congestion fees for token swaps using an LLM.
 *
 * - estimateNetworkFees - Function to estimate transaction fees based on network congestion.
 * - EstimateNetworkFeesInput - Input type for the estimateNetworkFees function.
 * - EstimateNetworkFeesOutput - Return type for the estimateNetworkFees function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EstimateNetworkFeesInputSchema = z.object({
  inputToken: z.string().describe('The symbol of the input token (e.g., AGT, BTC).'),
  outputToken: z.string().describe('The symbol of the output token (e.g., S96t, BTCYT).'),
  amount: z.number().describe('The amount of the input token to be exchanged.'),
});
export type EstimateNetworkFeesInput = z.infer<typeof EstimateNetworkFeesInputSchema>;

const EstimateNetworkFeesOutputSchema = z.object({
  estimatedFee: z.number().describe('The estimated transaction fee in USD.'),
  optimalSwapTime: z.string().describe('A suggestion for the optimal time to execute the swap based on network congestion.'),
});
export type EstimateNetworkFeesOutput = z.infer<typeof EstimateNetworkFeesOutputSchema>;

export async function estimateNetworkFees(input: EstimateNetworkFeesInput): Promise<EstimateNetworkFeesOutput> {
  return estimateNetworkFeesFlow(input);
}

const estimateNetworkFeesPrompt = ai.definePrompt({
  name: 'estimateNetworkFeesPrompt',
  input: {schema: EstimateNetworkFeesInputSchema},
  output: {schema: EstimateNetworkFeesOutputSchema},
  prompt: `You are a blockchain transaction fee estimator. You will receive details about a token swap and must estimate the network transaction fee in USD and suggest an optimal time to execute the swap to minimize fees based on network congestion.

Input Token: {{{inputToken}}}
Output Token: {{{outputToken}}}
Amount: {{{amount}}}

Respond with an estimated transaction fee and a time to execute the swap with the least congestion.
`,
});

const estimateNetworkFeesFlow = ai.defineFlow(
  {
    name: 'estimateNetworkFeesFlow',
    inputSchema: EstimateNetworkFeesInputSchema,
    outputSchema: EstimateNetworkFeesOutputSchema,
  },
  async input => {
    const {output} = await estimateNetworkFeesPrompt(input);
    return output!;
  }
);

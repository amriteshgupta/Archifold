// This file implements the AI-powered search across the portfolio.

'use server';

/**
 * @fileOverview Implements an AI-powered search tool to query across the architect's portfolio, 
 * including project details, service outlines, and other relevant information.
 *
 * @module ai-search-across-portfolio
 *
 * @typedef {Object} SearchPortfolioInput
 * @property {string} query - The search query from the user.
 *
 * @typedef {Object} SearchPortfolioOutput
 * @property {string} results - The AI-generated search results from the portfolio.
 *
 * @function searchPortfolio - A function that takes a search query and returns AI-generated results.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SearchPortfolioInputSchema = z.object({
  query: z.string().describe('The search query from the user.'),
});

export type SearchPortfolioInput = z.infer<typeof SearchPortfolioInputSchema>;

const SearchPortfolioOutputSchema = z.object({
  results: z.string().describe('The AI-generated search results from the portfolio.'),
});

export type SearchPortfolioOutput = z.infer<typeof SearchPortfolioOutputSchema>;

export async function searchPortfolio(input: SearchPortfolioInput): Promise<SearchPortfolioOutput> {
  return searchPortfolioFlow(input);
}

const searchPortfolioPrompt = ai.definePrompt({
  name: 'searchPortfolioPrompt',
  input: {schema: SearchPortfolioInputSchema},
  output: {schema: SearchPortfolioOutputSchema},
  prompt: `You are an AI assistant designed to search across an architect\'s portfolio.

    The portfolio includes projects with descriptions and details, service outlines, and an 'About Me' section.

    The user will provide a search query, and you should return relevant information from the portfolio.

    Search Query: {{{query}}}
  `,
});

const searchPortfolioFlow = ai.defineFlow(
  {
    name: 'searchPortfolioFlow',
    inputSchema: SearchPortfolioInputSchema,
    outputSchema: SearchPortfolioOutputSchema,
  },
  async input => {
    const {output} = await searchPortfolioPrompt(input);
    return output!;
  }
);

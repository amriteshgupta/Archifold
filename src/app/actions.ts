'use server';
import { searchPortfolio, type SearchPortfolioInput } from '@/ai/flows/ai-search-across-portfolio';
import { projects, services, about } from '@/lib/data';

export async function getAiSearchResults(input: SearchPortfolioInput) {
  // In a real-world scenario with a more complex RAG setup, you'd use embeddings.
  // Here, we'll provide the text content as context within the limitations of the prompt.
  // This is a simplified approach to make the AI aware of the site's content.
  const portfolioContext = `
    PORTFOLIO CONTEXT:
    
    ABOUT THE ARCHITECT:
    Name: ${about.name}, ${about.title}
    Bio: ${about.bio}
    Philosophy: ${about.philosophy}

    SERVICES OFFERED:
    ${services.map(s => `- ${s.title}: ${s.description}`).join('\n')}

    PROJECTS:
    ${projects.map(p => `
      - Project Title: ${p.title}
        Category: ${p.category}
        Location: ${p.location}
        Description: ${p.description}
        Details: ${p.details}
    `).join('')}
  `;

  const augmentedQuery = `
    ${portfolioContext}

    USER QUERY: "${input.query}"

    Based on the PORTFOLIO CONTEXT provided above, answer the USER QUERY.
  `;

  const response = await searchPortfolio({ query: augmentedQuery });
  return response.results;
}

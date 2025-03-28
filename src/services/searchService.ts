const API_BASE_URL = 'http://localhost:3001/api';

export interface SearchResult {
  id: string;
  score: number;
  [key: string]: any;
}

export interface SearchResponse {
  results: SearchResult[];
  totalCount: number;
}

export const searchService = {
  async search(query: string, collection: string): Promise<SearchResponse> {
    const response = await fetch(`${API_BASE_URL}/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, collection }),
    });

    if (!response.ok) {
      throw new Error('Search request failed');
    }

    return response.json();
  },

  async getCollections(): Promise<string[]> {
    const response = await fetch(`${API_BASE_URL}/collections`);

    if (!response.ok) {
      throw new Error('Failed to fetch collections');
    }

    return response.json();
  },
}; 
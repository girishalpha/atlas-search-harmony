export interface SearchResult {
  [key: string]: any;
  score?: number;
}

export interface SearchResponse {
  results: SearchResult[];
  totalCount: number;
  progress?: number;
}

class SearchService {
  private baseUrl = '/api';

  async search(query: string, collection: string): Promise<SearchResponse> {
    const response = await fetch(`${this.baseUrl}/search`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query, collection }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Search failed');
    }

    return response.json();
  }

  async getCollections(): Promise<string[]> {
    const response = await fetch(`${this.baseUrl}/collections`);

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Failed to fetch collections');
    }

    return response.json();
  }
}

export const searchService = new SearchService(); 
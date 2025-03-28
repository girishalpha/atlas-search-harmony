
import { toast } from "@/components/ui/sonner";

const MONGODB_ATLAS_PROJECT_ID = "67e52187e59dca696d4595f9";
const MONGODB_ATLAS_PUBLIC_KEY = "wbiillmn";
const MONGODB_ATLAS_PRIVATE_KEY = "29da49d5-0941-4755-81de-8f379146ec50";
const MONGODB_ATLAS_CLUSTER = "playgroundcluster";
const MONGODB_DATABASE = "Play";

interface SearchResult {
  id: string;
  score: number;
  [key: string]: any;
}

interface SearchResponse {
  results: SearchResult[];
  count: number;
  totalCount: number;
}

const basicAuth = btoa(`${MONGODB_ATLAS_PUBLIC_KEY}:${MONGODB_ATLAS_PRIVATE_KEY}`);

export async function performAtlasSearch(
  collection: string, 
  query: string, 
  limit: number = 10
): Promise<SearchResponse> {
  try {
    const searchUrl = `https://cloud.mongodb.com/api/atlas/v1.0/groups/${MONGODB_ATLAS_PROJECT_ID}/clusters/${MONGODB_ATLAS_CLUSTER}/search`;
    
    const searchPayload = {
      database: MONGODB_DATABASE,
      collection,
      query: {
        text: {
          query: query,
          path: { wildcard: "*" } // Search across all text fields
        }
      },
      limit
    };

    const response = await fetch(searchUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${basicAuth}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(searchPayload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Atlas Search API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    
    // Format the search results
    return {
      results: data.results || [],
      count: data.results?.length || 0,
      totalCount: data.count || 0
    };
  } catch (error) {
    console.error("Error performing Atlas search:", error);
    toast.error("Failed to perform search. Please try again.");
    return { results: [], count: 0, totalCount: 0 };
  }
}

export async function getCollections(): Promise<string[]> {
  try {
    const url = `https://cloud.mongodb.com/api/atlas/v1.0/groups/${MONGODB_ATLAS_PROJECT_ID}/clusters/${MONGODB_ATLAS_CLUSTER}/databases/${MONGODB_DATABASE}/collections`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${basicAuth}`,
        'Content-Type': 'application/json'
      }
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch collections: ${response.status}`);
    }

    const data = await response.json();
    return data.results?.map((collection: any) => collection.name) || [];
  } catch (error) {
    console.error("Error fetching collections:", error);
    toast.error("Failed to load collections");
    return [];
  }
}


import { toast } from "sonner";

// MongoDB Atlas API configuration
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

// Basic auth for MongoDB Atlas API
const basicAuth = btoa(`${MONGODB_ATLAS_PUBLIC_KEY}:${MONGODB_ATLAS_PRIVATE_KEY}`);

export async function performAtlasSearch(
  collection: string, 
  query: string, 
  limit: number = 10
): Promise<SearchResponse> {
  try {
    // Use the Atlas Search API endpoint
    const searchUrl = `https://cloud.mongodb.com/api/atlas/v2.0/groups/${MONGODB_ATLAS_PROJECT_ID}/clusters/${MONGODB_ATLAS_CLUSTER}:searchIndexes`;
    
    // Standard Atlas Search payload for text search
    const searchPayload = {
      database: MONGODB_DATABASE,
      collection,
      query: JSON.stringify({
        $search: {
          text: {
            query: query,
            path: { wildcard: "*" }
          }
        }
      }),
      limit
    };

    console.log("Sending search request to Atlas:", searchUrl);
    console.log("Search payload:", searchPayload);

    const response = await fetch(searchUrl, {
      method: 'POST',
      headers: {
        'Authorization': `Basic ${basicAuth}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      body: JSON.stringify(searchPayload)
    });

    console.log("Atlas search response status:", response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error("Atlas search error response:", errorText);
      throw new Error(`Atlas Search API error: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log("Atlas search response data:", data);
    
    // Format the search results
    return {
      results: (data.results || []).map((item: any) => ({
        id: item._id || item.id || '',
        score: item.score || 0,
        ...item
      })),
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
    // Use the Atlas API for listing collections
    const url = `https://cloud.mongodb.com/api/atlas/v2.0/groups/${MONGODB_ATLAS_PROJECT_ID}/dbs/${MONGODB_DATABASE}/collections`;
    
    console.log("Fetching collections from Atlas:", url);

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${basicAuth}`,
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    });

    console.log("Atlas collections response status:", response.status);
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error("Atlas collections error response:", errorText);
      throw new Error(`Failed to fetch collections: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log("Atlas collections response data:", data);
    
    return (data.results || []).map((collection: any) => collection.name);
  } catch (error) {
    console.error("Error fetching collections:", error);
    toast.error("Failed to load collections. Please check your MongoDB Atlas credentials.");
    return [];
  }
}

import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';
import Fuse from 'fuse.js';
import type { IFuseOptions, FuseResult } from 'fuse.js';

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error('MONGODB_URI environment variable is not defined');
}

const client = new MongoClient(uri);

// Cache for storing search results
const searchCache = new Map<string, any[]>();

// Function to create Fuse instance with optimized options
const createFuseInstance = (documents: any[], query: string) => {
  // Split query into words and phrases
  const phrases = query.match(/"([^"]+)"/g) || [];
  const words = query.replace(/"([^"]+)"/g, '').trim().split(/\s+/).filter(Boolean);
  
  // Create a combined search pattern
  const searchPattern = [
    ...phrases.map(p => p.replace(/"/g, '')), // Exact phrases
    ...words // Individual words
  ].filter(Boolean);

  const fuseOptions: IFuseOptions<any> = {
    keys: [
      { name: 'full_name', weight: 5 },
      { name: 'first_name', weight: 5 },
      { name: 'last_name', weight: 5 },
      { name: 'job_title', weight: 4 },
      { name: 'job_company_name', weight: 4 },
      { name: 'industry', weight: 4 },
      { name: 'summary', weight: 4 },
      { name: 'location_name', weight: 3 },
      { name: 'job_company_location_name', weight: 3 },
      { name: 'location_locality', weight: 3 },
      { name: 'location_region', weight: 3 },
      { name: 'location_country', weight: 3 }
    ],
    threshold: 0.3,
    includeScore: true,
    useExtendedSearch: true,
    findAllMatches: true,
    ignoreLocation: true,
    minMatchCharLength: 2
  };

  const fuse = new Fuse(documents, fuseOptions);

  // Search for each pattern and combine results
  const allResults = searchPattern.reduce((acc: FuseResult<any>[], pattern) => {
    const results = fuse.search(pattern);
    return [...acc, ...results];
  }, []);

  // Remove duplicates and sort by score
  const uniqueResults = Array.from(
    new Map(allResults.map(result => [result.item._id, result])).values()
  ).sort((a, b) => (b.score || 0) - (a.score || 0));

  return uniqueResults;
};

export async function POST(request: Request) {
  try {
    const { query, collection } = await request.json();
    
    if (!query || !collection) {
      return NextResponse.json(
        { error: 'Query and collection are required' },
        { status: 400 }
      );
    }

    await client.connect();
    const db = client.db();
    const searchCollection = db.collection(collection);

    // Verify collection exists
    const collections = await db.listCollections().toArray();
    const collectionExists = collections.some(col => col.name === collection);
    
    if (!collectionExists) {
      return NextResponse.json(
        { error: `Collection '${collection}' not found` },
        { status: 404 }
      );
    }

    // Check cache first
    const cacheKey = `${collection}:${query}`;
    if (searchCache.has(cacheKey)) {
      return NextResponse.json({
        results: searchCache.get(cacheKey),
        totalCount: searchCache.get(cacheKey)?.length || 0
      });
    }

    // Get all documents from the collection
    const documents = await searchCollection.find({}).toArray();

    // Process search in chunks
    const CHUNK_SIZE = 1000;
    const chunks = [];
    for (let i = 0; i < documents.length; i += CHUNK_SIZE) {
      chunks.push(documents.slice(i, i + CHUNK_SIZE));
    }

    let results: FuseResult<any>[] = [];
    let progress = 0;

    for (const chunk of chunks) {
      const chunkResults = createFuseInstance(chunk, query);
      results.push(...chunkResults);
      
      progress = Math.min(100, Math.floor((results.length / documents.length) * 100));
    }

    // Sort and format results
    const sortedResults = results
      .sort((a, b) => (b.score || 0) - (a.score || 0))
      .map(result => ({
        ...result.item,
        score: result.score
      }));

    // Cache the results
    searchCache.set(cacheKey, sortedResults);

    await client.close();

    return NextResponse.json({
      results: sortedResults,
      totalCount: sortedResults.length,
      progress: 100
    });
  } catch (error: any) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Search failed', details: error.message },
      { status: 500 }
    );
  }
} 
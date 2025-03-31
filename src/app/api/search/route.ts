import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error('MONGODB_URI environment variable is not defined');
}

const client = new MongoClient(uri);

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

    // Perform comprehensive search across all relevant fields
    const searchResults = await searchCollection.aggregate([
      {
        $search: {
          index: "default",
          compound: {
            should: [
              // Name fields with highest boost
              {
                text: {
                  query: query,
                  path: ["full_name", "first_name", "last_name"],
                  score: {
                    boost: {
                      value: 5
                    }
                  }
                }
              },
              // Job related fields
              {
                text: {
                  query: query,
                  path: ["job_title", "job_company_name", "industry", "summary"],
                  score: {
                    boost: {
                      value: 4
                    }
                  }
                }
              },
              // Location fields
              {
                text: {
                  query: query,
                  path: ["location_name", "job_company_location_name", "location_locality", "location_region", "location_country"],
                  score: {
                    boost: {
                      value: 3
                    }
                  }
                }
              },
              // Contact and profile fields
              {
                text: {
                  query: query,
                  path: ["work_email", "linkedin_url", "facebook_url", "phone_numbers", "emails"],
                  score: {
                    boost: {
                      value: 2
                    }
                  }
                }
              },
              // All other fields with fuzzy matching
              {
                text: {
                  query: query,
                  path: "*",
                  fuzzy: {
                    maxEdits: 2,
                    prefixLength: 1
                  },
                  score: {
                    boost: {
                      value: 1
                    }
                  }
                }
              }
            ],
            minimumShouldMatch: 1
          }
        }
      },
      {
        $limit: 50
      }
    ]).toArray();

    await client.close();

    return NextResponse.json({
      results: searchResults,
      totalCount: searchResults.length
    });
  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { error: 'Failed to perform search' },
      { status: 500 }
    );
  }
} 
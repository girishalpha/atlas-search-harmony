import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { MongoClient } from 'mongodb';

dotenv.config();

const app = express();
const port = process.env.PORT || 3001;

// CORS configuration
const corsOptions = {
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173', 'http://localhost:8080'], // Added port 8080
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type'],
  credentials: true
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());

// MongoDB connection
const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error('MONGODB_URI environment variable is not defined');
}

const client = new MongoClient(uri);

// Connect to MongoDB
async function connectToMongoDB() {
  try {
    await client.connect();
    console.log('Connected to MongoDB Atlas');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
}

// Error handling middleware
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// Search endpoint
app.post('/api/search', async (req, res) => {
  try {
    const { query, collection } = req.body;
    
    if (!query || !collection) {
      return res.status(400).json({ error: 'Query and collection are required' });
    }

    const db = client.db();
    const searchCollection = db.collection(collection);

    // Verify collection exists
    const collections = await db.listCollections().toArray();
    const collectionExists = collections.some(col => col.name === collection);
    
    if (!collectionExists) {
      return res.status(404).json({ error: `Collection '${collection}' not found` });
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

    console.log('Search results:', searchResults); // Debug log

    res.json({
      results: searchResults,
      totalCount: searchResults.length
    });
  } catch (error) {
    console.error('Search error:', error);
    res.status(500).json({ error: 'Failed to perform search' });
  }
});

// Get available collections endpoint
app.get('/api/collections', async (req, res) => {
  try {
    const db = client.db();
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(col => col.name);
    res.json(collectionNames);
  } catch (error) {
    console.error('Error fetching collections:', error);
    res.status(500).json({ error: 'Failed to fetch collections' });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Start server
connectToMongoDB().then(() => {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}); 
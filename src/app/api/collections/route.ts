import { NextResponse } from 'next/server';
import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
if (!uri) {
  throw new Error('MONGODB_URI environment variable is not defined');
}

const client = new MongoClient(uri);

export async function GET() {
  try {
    await client.connect();
    const db = client.db();
    const collections = await db.listCollections().toArray();
    const collectionNames = collections.map(col => col.name);
    await client.close();
    
    return NextResponse.json(collectionNames);
  } catch (error) {
    console.error('Error fetching collections:', error);
    return NextResponse.json(
      { error: 'Failed to fetch collections' },
      { status: 500 }
    );
  }
} 
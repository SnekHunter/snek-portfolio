import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;  // Store your MongoDB connection string securely in Vercel environment variables
let client;
let clientPromise;

if (!uri) {
  throw new Error("Please add your MongoDB URI to the environment variables");
}

if (!client) {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export default async function handler(req, res) {
  try {
    const client = await clientPromise;
    const db = client.db("MongoCluster"); // Use your DB name here

    // Example: fetch all documents from 'items' collection
    const items = await db.collection("items").find({}).toArray();

    res.status(200).json(items);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
}

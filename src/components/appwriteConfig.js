// Import Client and Databases class from Appwrite SDK
import { Client, Databases } from "appwrite";

// Create a new Appwrite client
const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT) // Your Appwrite endpoint
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);              // Your project ID from Appwrite console

// Create a Databases object (to talk with collections)
export const databases = new Databases(client);

// Save IDs so we don’t repeat them everywhere
export const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
export const MOVIES_COLLECTION_ID =  import.meta.env.VITE_APPWRITE_MOVIES_COLLECTION_ID;

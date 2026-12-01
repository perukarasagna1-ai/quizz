import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';
import { seedIfEmpty } from '../seed/seedData.js';

let memoryServer = null;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
    await seedIfEmpty();
  } catch (error) {
    console.warn(`Local MongoDB unavailable (${error.message}). Starting embedded MongoDB...`);
    try {
      memoryServer = await MongoMemoryServer.create();
      const uri = memoryServer.getUri();
      const conn = await mongoose.connect(uri);
      console.log(`Embedded MongoDB Connected: ${conn.connection.host}`);
      await seedIfEmpty();
    } catch (memErr) {
      console.error(`MongoDB Connection Error: ${memErr.message}`);
      process.exit(1);
    }
  }
};

export default connectDB;

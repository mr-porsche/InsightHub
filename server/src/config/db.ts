import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDB(): Promise<void> {
  try {
    await mongoose.connect(env.DATABASE_URI);
    console.log('🗄️ MongoDB connected');
  } catch (err) {
    console.log('❌ MongoDB connection failed', err);
    process.exit(1);
  }
}

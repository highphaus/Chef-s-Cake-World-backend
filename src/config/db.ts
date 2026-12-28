import mongoose from 'mongoose';
import { Branch } from '../models/Branch.js';

export const connectDB = async (): Promise<void> => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/chefscakeworld';
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
      autoIndex: true,
    });
    console.log(`[Database] MongoDB Connected: ${mongoose.connection.host}/${mongoose.connection.name}`);

    // Ensure legacy Attingal branch records in MongoDB are permanently migrated to Alamcode
    try {
      await Branch.updateMany(
        {
          $or: [
            { branchCode: 'CCW-KL-07' },
            { name: /attingal/i },
            { city: /attingal/i },
            { address: /attingal/i },
          ],
        },
        {
          $set: {
            name: "Chef's Cake World, Alamcode",
            address: 'Alamcode Junction, NH66, Thiruvananthapuram, Kerala 695102',
            city: 'Alamcode',
            image: '/Branches/Alamcode.webp',
          },
        }
      );
    } catch {
      // Non-fatal branch rename safeguard
    }
  } catch (error: any) {
    console.warn(`[Database] Warning: Could not connect to MongoDB Atlas (${error.message}). Running in mock/in-memory fallback mode for local development.`);
  }
};


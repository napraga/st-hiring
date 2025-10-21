import mongoose from 'mongoose';

const connectDB = async (): Promise<void> => {
  try {
    const uri = process.env.MONGO_URI as string;
    if (!uri) throw new Error('MONGO_URI not defined in .env');

    // No conectar a Mongo real durante los tests
    if (process.env.NODE_ENV === 'test') {
      console.log('🧪 Skipping MongoDB connection in test environment');
      return;
    }

    mongoose.set('strictQuery', true);
    mongoose.set('bufferCommands', false);

    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });

    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    // Solo terminamos el proceso si NO estamos en test
    if (process.env.NODE_ENV !== 'test') process.exit(1);
  }
};

export default connectDB;

const mongoose = require('mongoose');

const connectDatabase = async () => {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    console.warn('MONGO_URI is not set. Running with in-memory fallback.');
    return;
  }

  await mongoose.connect(mongoUri);
  console.log('Connected to MongoDB Atlas');
};

module.exports = { connectDatabase };

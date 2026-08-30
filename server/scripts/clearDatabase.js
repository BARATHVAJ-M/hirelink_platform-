// Script to clear the entire database
const mongoose = require('mongoose');
const connectDB = require('../config/database');

const clearDatabase = async () => {
  await connectDB();
  console.log('Clearing database...');
  const collections = mongoose.connection.collections;
  for (const key in collections) {
    const collection = collections[key];
    await collection.deleteMany();
  }
  console.log('Database cleared successfully');
  process.exit();
};

if (require.main === module) {
  clearDatabase();
}

module.exports = clearDatabase;

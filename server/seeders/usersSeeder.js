// Dummy seeder for Users
const mongoose = require('mongoose');
const User = require('../models/User');
const connectDB = require('../config/database');

const seedUsers = async () => {
  await connectDB();
  console.log('Seeding users...');
  // Logic to seed demo users
  console.log('Users seeded successfully');
  process.exit();
};

if (require.main === module) {
  seedUsers();
}

module.exports = seedUsers;

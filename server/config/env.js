const dotenv = require('dotenv');
dotenv.config();

// Define all required env variables
const ENV = {
  PORT: process.env.PORT || 5000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  MONGO_URI: process.env.MONGO_URI,
  JWT_SECRET: process.env.JWT_SECRET,
  JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '15m',
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET,
  JWT_REFRESH_EXPIRES_IN: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
};

// Validate that critical env variables exist
const validateEnv = () => {
  const required = ['MONGO_URI', 'JWT_SECRET', 'JWT_REFRESH_SECRET'];
  required.forEach((key) => {
    if (!ENV[key]) {
      console.error(`[FATAL ERROR]: Missing environment variable: ${key}`);
      process.exit(1);
    }
  });
};

validateEnv();

module.exports = ENV;

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const ENV = require('./config/env');
const connectDB = require('./config/database');
const logger = require('./utils/logger');
const apiV1Routes = require('./routes/v1');
const errorHandler = require('./middlewares/error');
const notFound = require('./middlewares/notFound');
const requestIdMiddleware = require('./middlewares/requestId');
const setupSwagger = require('./docs/swagger');

// Initialize Express App
const app = express();

// 1. Security Middlewares
app.use(helmet()); // Secure HTTP headers
app.use(cors()); // Enable CORS

// Rate Limiting (Max 100 requests per 15 minutes)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    status: 429,
    message: 'Too many requests from this IP, please try again after 15 minutes',
    data: null,
    errors: 'RATE_LIMIT_EXCEEDED'
  }
});
app.use('/api/', limiter);

// 2. Body Parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 3. Request ID Middleware
app.use(requestIdMiddleware);

// 4. Logger Middleware (Morgan integrated with Winston)
// Log the request ID as well
morgan.token('id', function getId(req) { return req.id; });
app.use(morgan(':id :method :url :status :res[content-length] - :response-time ms', { 
  stream: { write: (message) => logger.info(message.trim()) } 
}));

// 5. Swagger Documentation
setupSwagger(app);

// 6. API Routes (Versioned)
app.use('/api/v1', apiV1Routes);

// 7. 404 Handler
app.use(notFound);

// 8. Global Error Handler
app.use(errorHandler);

// Connect to Database and Start Server
const startServer = async () => {
  await connectDB();
  app.listen(ENV.PORT, () => {
    logger.info(`Server running in ${ENV.NODE_ENV} mode on port ${ENV.PORT}`);
    logger.info(`API Docs available at http://localhost:${ENV.PORT}/api/docs`);
  });
};

startServer();

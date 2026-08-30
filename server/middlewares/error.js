const { errorResponse } = require('../helpers/response');
const logger = require('../utils/logger');
const ENV = require('../config/env');
const BaseError = require('../errors/BaseError');

const errorHandler = (err, req, res, next) => {
  logger.error(err.stack);

  let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  let message = err.message || 'Internal Server Error';
  let errors = ENV.NODE_ENV === 'development' ? err.stack : null;

  if (err instanceof BaseError) {
    statusCode = err.statusCode;
    message = err.message;
    errors = err.data;
  } else if (err.name === 'CastError' && err.kind === 'ObjectId') {
    statusCode = 404;
    message = 'Resource not found';
  }

  return errorResponse(req, res, statusCode, message, errors);
};

module.exports = errorHandler;

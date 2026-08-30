const HTTP_STATUS = require('../constants/httpStatus');

/**
 * Standardized API Response Formatter
 * As requested: { success, status, message, data, errors, timestamp, path, requestId }
 */
exports.successResponse = (req, res, statusCode = HTTP_STATUS.OK, message = 'Success', data = {}) => {
  return res.status(statusCode).json({
    success: true,
    status: statusCode,
    message,
    data,
    errors: null,
    timestamp: new Date().toISOString(),
    path: req.originalUrl,
    requestId: req.id,
  });
};

exports.errorResponse = (req, res, statusCode = HTTP_STATUS.INTERNAL_SERVER_ERROR, message = 'Error', errors = null) => {
  return res.status(statusCode).json({
    success: false,
    status: statusCode,
    message,
    data: null,
    errors,
    timestamp: new Date().toISOString(),
    path: req.originalUrl,
    requestId: req.id,
  });
};

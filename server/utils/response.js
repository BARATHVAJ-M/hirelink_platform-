/**
 * Standardized API Response Formatter
 * As requested: { success, message, data, error }
 */

exports.successResponse = (res, statusCode = 200, message = 'Success', data = {}) => {
  return res.status(statusCode).json({
    success: true,
    message,
    data,
    error: null,
  });
};

exports.errorResponse = (res, statusCode = 500, message = 'Internal Server Error', errorDetails = null) => {
  return res.status(statusCode).json({
    success: false,
    message,
    data: null,
    error: errorDetails,
  });
};

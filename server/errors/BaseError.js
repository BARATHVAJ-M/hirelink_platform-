class BaseError extends Error {
  constructor(name, statusCode, isOperational, description, data = null) {
    super(description);
    Object.setPrototypeOf(this, new.target.prototype);

    this.name = name;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    this.data = data;
    Error.captureStackTrace(this);
  }
}

module.exports = BaseError;

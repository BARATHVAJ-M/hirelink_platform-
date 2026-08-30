const BaseError = require('./BaseError');
const HTTP_STATUS = require('../constants/httpStatus');

class NotFound extends BaseError {
  constructor(description = 'Not Found', data = null) {
    super('NotFound', HTTP_STATUS.NOT_FOUND, true, description, data);
  }
}

module.exports = NotFound;

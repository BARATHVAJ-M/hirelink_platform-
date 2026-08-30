const BaseError = require('./BaseError');
const HTTP_STATUS = require('../constants/httpStatus');

class Unauthorized extends BaseError {
  constructor(description = 'Unauthorized', data = null) {
    super('Unauthorized', HTTP_STATUS.UNAUTHORIZED, true, description, data);
  }
}

module.exports = Unauthorized;

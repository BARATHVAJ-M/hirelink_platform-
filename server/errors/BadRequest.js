const BaseError = require('./BaseError');
const HTTP_STATUS = require('../constants/httpStatus');

class BadRequest extends BaseError {
  constructor(description = 'Bad Request', data = null) {
    super('BadRequest', HTTP_STATUS.BAD_REQUEST, true, description, data);
  }
}

module.exports = BadRequest;

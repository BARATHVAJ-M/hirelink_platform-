const BaseError = require('./BaseError');
const HTTP_STATUS = require('../constants/httpStatus');

class Validation extends BaseError {
  constructor(description = 'Validation Error', errors = null) {
    super('Validation', HTTP_STATUS.UNPROCESSABLE_ENTITY, true, description, errors);
  }
}

module.exports = Validation;

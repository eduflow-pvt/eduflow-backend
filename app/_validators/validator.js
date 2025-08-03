const { validationResult } = require('express-validator')

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (errors.isEmpty()) {
    return next();
  }
  const extractedErrors = [];
  errors.array().map((err) => extractedErrors.push({ [err.param]: err.msg }));
  return res.error({ code: 422, message: 'Validation failed for some data', errors: extractedErrors });
};
module.exports = {
  validate,
};

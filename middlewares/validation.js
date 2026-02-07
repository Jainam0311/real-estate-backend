const Joi = require('joi');
const { ValidationError } = require('../utils/errors');

/**
 * Validation middleware factory
 * Validates request body, query, or params using Joi schema
 */
const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const { error, value } = schema.validate(req[source], {
      abortEarly: false,
      stripUnknown: true,
    });

    if (error) {
      const errors = error.details.map((detail) => ({
        field: detail.path.join('.'),
        message: detail.message,
      }));

      return next(
        new ValidationError(
          errors.map((e) => `${e.field}: ${e.message}`).join(', ')
        )
      );
    }

    req[source] = value;
    next();
  };
};

module.exports = { validate };


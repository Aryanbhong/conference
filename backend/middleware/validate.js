const { validationResult } = require('express-validator');
const { cleanupUploadedFile } = require('./errorHandler');

/**
 * Collect express-validator errors and respond with a consistent JSON shape.
 */
const validateRequest = (req, res, next) => {
  const result = validationResult(req);

  if (result.isEmpty()) {
    return next();
  }

  if (req.file) {
    cleanupUploadedFile(req.file);
  }

  const errors = result.array().map((err) => ({
    field: err.path,
    message: err.msg,
  }));

  return res.status(400).json({
    success: false,
    message: errors[0].message,
    data: { errors },
  });
};

/**
 * Shared phone format validator: allows +, spaces, hyphens, parentheses, 7-15 digits.
 */
const isValidPhone = (value) => {
  if (typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (!/^[+]?[\d\s()-]{7,25}$/.test(trimmed)) return false;
  const digitCount = trimmed.replace(/\D/g, '').length;
  return digitCount >= 7 && digitCount <= 15;
};

module.exports = {
  validateRequest,
  isValidPhone,
};

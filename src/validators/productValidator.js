const { body, validationResult } = require('express-validator');

// Product validation rules
const productValidationRules = () => {
  return [
    body('name')
      .trim()
      .notEmpty()
      .withMessage('Product name is required')
      .isLength({ min: 1 })
      .withMessage('Product name cannot be empty'),
    body('category')
      .trim()
      .optional({ checkFalsy: true })
      .isString()
      .withMessage('Category must be a string'),
    body('price')
      .notEmpty()
      .withMessage('Price is required')
      .isFloat({ min: 0 })
      .withMessage('Price must be a positive number'),
    body('quantity')
      .notEmpty()
      .withMessage('Quantity is required')
      .isInt({ min: 0 })
      .withMessage('Quantity must be a non-negative integer'),
  ];
};

// Validation result handler middleware
const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors.array(),
    });
  }
  next();
};

module.exports = {
  productValidationRules,
  validate,
};

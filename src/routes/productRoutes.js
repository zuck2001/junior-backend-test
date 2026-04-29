const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');
const authenticateToken = require('../middleware/authenticateToken');
const authorizeAdmin = require('../middleware/authorizeAdmin');
const { productValidationRules, validate } = require('../validators/productValidator');

// POST /products - Create a new product (admin only)
router.post(
  '/',
  authenticateToken,
  authorizeAdmin,
  productValidationRules(),
  validate,
  productController.createProduct
);

// GET /products - Get all products with pagination (no auth required)
router.get('/', productController.getAllProducts);

// GET /products/:id - Get a single product by ID (no auth required)
router.get('/:id', productController.getProductById);

// PUT /products/:id - Update a product (admin only)
router.put(
  '/:id',
  authenticateToken,
  authorizeAdmin,
  productValidationRules(),
  validate,
  productController.updateProduct
);

// DELETE /products/:id - Delete a product (admin only)
router.delete(
  '/:id',
  authenticateToken,
  authorizeAdmin,
  productController.deleteProduct
);

module.exports = router;

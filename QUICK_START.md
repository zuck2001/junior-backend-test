# Quick Start Guide

## Database Optimization "Challenge 2"

See `/docs_challenge_2` folder for SQL and MongoDB query optimization examples.

## 1. Install Dependencies
```bash
npm install
```

## 2. Start MongoDB
```bash
# Option 1: Local MongoDB
mongod

# Option 2: MongoDB Atlas
# Update MONGODB_URI in .env with your connection string
```
# Option 3: Use Docker "My Choice"
# run: docker run -d -p 27017:27017 --name mongodb mongo:latest


## 3. Start Server
```bash
npm run dev
```

You should see:
```
✓ Server running on http://localhost:5000
✓ Environment: development
MongoDB Connected: localhost
```

## 4. Test the API

### Step 1: Login to get JWT token
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

Response will include a token like:
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Step 2: Create a Product (as admin)
```bash
# Replace TOKEN with the token from login
curl -X POST http://localhost:5000/products \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "name": "Laptop",
    "category": "Electronics",
    "price": 999.99,
    "quantity": 10
  }'
```

### Step 3: Get All Products
```bash
curl http://localhost:5000/products
```

### Step 4: Get Single Product
```bash
# Replace PRODUCT_ID with the actual product ID
curl http://localhost:5000/products/PRODUCT_ID
```

### Step 5: Update Product (as admin)
```bash
curl -X PUT http://localhost:5000/products/PRODUCT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{
    "price": 1299.99,
    "quantity": 5
  }'
```

### Step 6: Delete Product (as admin)
```bash
curl -X DELETE http://localhost:5000/products/PRODUCT_ID \
  -H "Authorization: Bearer TOKEN"
```

## Test Credentials

| Role | Username | Password |
|------|----------|----------|
| Admin | admin | admin123 |
| User | user | user123 |

**Note:** Only admin can create, update, and delete products. Users can only view products.

## File Structure Overview

```
├── .env                      # Environment configuration
├── .gitignore               # Git ignore rules
├── package.json             # Project dependencies
├── API_DOCUMENTATION.md     # Complete API documentation
├── QUICK_START.md           # This file
└── src/
    ├── server.js            # Main server entry point
    ├── config/
    │   └── database.js      # MongoDB connection
    ├── controllers/
    │   ├── authController.js
    │   └── productController.js
    ├── middleware/
    │   ├── authenticateToken.js
    │   └── authorizeAdmin.js
    ├── models/
    │   └── Product.js
    ├── routes/
    │   ├── authRoutes.js
    │   └── productRoutes.js
    └── validators/
        └── productValidator.js
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running: `mongod`
- Check MONGODB_URI in .env
- Verify MongoDB is accessible at the specified URI

### Port Already in Use
- Change PORT in .env to another port (e.g., 5001)
- Or kill the process using the port

### Token Errors
- Token might be expired (7 days by default)
- Login again to get a fresh token
- Include "Bearer " before the token in Authorization header

## Next Steps

1. Read [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) for complete API reference
2. Test all endpoints with provided curl examples or Postman
3. Implement additional features as needed
4. Add proper error handling and logging for production
5. Hash passwords before storing in database
6. Implement rate limiting for security

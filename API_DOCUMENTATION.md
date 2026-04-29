# Product Inventory System API - Setup & Usage Guide

## Project Structure

```
src/
├── config/
│   └── database.js          # MongoDB connection configuration
├── controllers/
│   ├── authController.js    # Authentication logic (login)
│   └── productController.js # Product CRUD operations
├── middleware/
│   ├── authenticateToken.js # JWT verification middleware
│   └── authorizeAdmin.js    # Admin authorization middleware
├── models/
│   └── Product.js           # MongoDB Product schema
├── routes/
│   ├── authRoutes.js        # Authentication endpoints
│   └── productRoutes.js     # Product endpoints
├── validators/
│   └── productValidator.js  # Express Validator rules
└── server.js                # Main server file
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Create/update `.env` file with your settings:
   ```
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/product-inventory
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRATION=7d
   CORS_ORIGIN=*
   ```

3. **Ensure MongoDB is running:**
   ```bash
   # Local MongoDB
   mongod
   
   # Or use MongoDB Atlas (update MONGODB_URI in .env)
   ```

## Running the Server

```bash
# Development mode (with auto-reload)
npm run dev

# Production mode
npm start
```

Server will be running at `http://localhost:5000`

## API Endpoints

### 1. Authentication

#### Login
- **POST** `/auth/login`
- **Body:**
  ```json
  {
    "username": "admin",
    "password": "admin123"
  }
  ```
- **Response:**
  ```json
  {
    "success": true,
    "message": "Login successful",
    "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "user": {
      "id": 1,
      "username": "admin",
      "role": "admin"
    }
  }
  ```

**Available Users:**
- Admin: `username: admin`, `password: admin123`
- User: `username: user`, `password: user123`

### 2. Products

#### Create Product (Admin Only)
- **POST** `/products`
- **Headers:** `Authorization: Bearer <token>`
- **Body:**
  ```json
  {
    "name": "Laptop",
    "category": "Electronics",
    "price": 999.99,
    "quantity": 10
  }
  ```
- **Response:** (201)
  ```json
  {
    "success": true,
    "message": "Product created successfully",
    "data": {
      "_id": "...",
      "name": "Laptop",
      "category": "Electronics",
      "price": 999.99,
      "quantity": 10,
      "createdAt": "2024-...",
      "updatedAt": "2024-..."
    }
  }
  ```

#### Get All Products (Pagination)
- **GET** `/products?page=1`
- **Query Params:**
  - `page` (optional, default: 1) - Page number
- **Response:** (200)
  ```json
  {
    "success": true,
    "message": "Products retrieved successfully",
    "data": [
      {
        "_id": "...",
        "name": "Laptop",
        "category": "Electronics",
        "price": 999.99,
        "quantity": 10,
        "createdAt": "2024-...",
        "updatedAt": "2024-..."
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 25,
      "pages": 3
    }
  }
  ```

#### Get Single Product
- **GET** `/products/:id`
- **Response:** (200)
  ```json
  {
    "success": true,
    "message": "Product retrieved successfully",
    "data": {
      "_id": "...",
      "name": "Laptop",
      "category": "Electronics",
      "price": 999.99,
      "quantity": 10,
      "createdAt": "2024-...",
      "updatedAt": "2024-..."
    }
  }
  ```

#### Update Product (Admin Only)
- **PUT** `/products/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Body:** (All fields optional)
  ```json
  {
    "name": "Gaming Laptop",
    "price": 1299.99,
    "quantity": 5
  }
  ```
- **Response:** (200)
  ```json
  {
    "success": true,
    "message": "Product updated successfully",
    "data": {
      "_id": "...",
      "name": "Gaming Laptop",
      "category": "Electronics",
      "price": 1299.99,
      "quantity": 5,
      "createdAt": "2024-...",
      "updatedAt": "2024-..."
    }
  }
  ```

#### Delete Product (Admin Only)
- **DELETE** `/products/:id`
- **Headers:** `Authorization: Bearer <token>`
- **Response:** (200)
  ```json
  {
    "success": true,
    "message": "Product deleted successfully",
    "data": {
      "_id": "...",
      "name": "Laptop",
      "category": "Electronics",
      "price": 999.99,
      "quantity": 10,
      "createdAt": "2024-...",
      "updatedAt": "2024-..."
    }
  }
  ```

## Input Validation

The API validates product data using Express Validator:

| Field | Validation |
|-------|-----------|
| `name` | Required, non-empty string |
| `category` | Optional, must be a string if provided |
| `price` | Required, must be positive number |
| `quantity` | Required, must be non-negative integer |

**Validation Error Response:**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [
    {
      "type": "field",
      "msg": "Product name is required",
      "path": "name",
      "location": "body"
    }
  ]
}
```

## Authentication & Authorization

- **JWT Authentication:** Protected routes require a valid JWT token in the `Authorization: Bearer <token>` header
- **Admin Authorization:** Admin-only routes (POST, PUT, DELETE for products) check the user's role from the JWT payload
- **Public Routes:** `GET /products` and `GET /products/:id` are accessible without authentication

## Error Responses

### 400 - Bad Request
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": [...]
}
```

### 401 - Unauthorized
```json
{
  "success": false,
  "message": "Access token is required"
}
```

### 403 - Forbidden
```json
{
  "success": false,
  "message": "Forbidden: Admin access required"
}
```

### 404 - Not Found
```json
{
  "success": false,
  "message": "Product not found"
}
```

### 500 - Internal Server Error
```json
{
  "success": false,
  "message": "Error message",
  "error": "Detailed error information"
}
```

## Testing with cURL

### Login
```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "admin", "password": "admin123"}'
```

### Create Product (replace TOKEN with actual token)
```bash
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

### Get All Products
```bash
curl http://localhost:5000/products
```

### Get All Products (Page 2)
```bash
curl http://localhost:5000/products?page=2
```

## Testing with Postman

1. Import the API endpoints into Postman
2. Create a Login request to get the JWT token
3. Use the token in subsequent requests:
   - Select "Authorization" tab
   - Choose "Bearer Token" type
   - Paste the token from login response

## Database Schema

**Products Collection:**
```json
{
  "_id": ObjectId,
  "name": String,
  "category": String,
  "price": Number,
  "quantity": Number,
  "createdAt": Date,
  "updatedAt": Date
}
```

**Indexes:**
- `category` (for efficient filtering)
- `price` (for efficient sorting)

## Security Features

- ✓ JWT authentication for protected routes
- ✓ Role-based authorization (admin checks)
- ✓ Input validation using Express Validator
- ✓ CORS enabled
- ✓ Error handling middleware
- ✓ Environment variable configuration

## Notes

- For production: Hash passwords, use environment variables for JWT_SECRET, enable HTTPS
- Consider implementing rate limiting
- Add comprehensive logging
- Implement proper error tracking
- Use database transactions for critical operations

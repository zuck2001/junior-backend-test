# Database Query Optimization

Although the main API uses MongoDB, the following demonstrates SQL and NoSQL query optimization knowledge.

---

## 1. Indexing

### MongoDB
db.products.createIndex({ category: 1, price: -1 });

### PostgreSQL
CREATE INDEX idx_category_price ON products(category, price);

Why:
- Speeds up filtering by category
- Speeds up sorting by price

---

## 2. Pagination Optimization

OFFSET becomes slow with large datasets.

Better approach (cursor-based):

SQL:
SELECT *
FROM products
WHERE price > last_price
ORDER BY price ASC
LIMIT 10;

MongoDB:
db.products.find({ price: { $gt: lastPrice } })
  .sort({ price: 1 })
  .limit(10);

---

## 3. Caching

Use Redis to cache frequently requested data such as:
- Product lists
- Filtered queries

---

## 4. Projection (MongoDB)

Return only needed fields:

db.products.find(
  { category: "Electronics" },
  { name: 1, price: 1 }
);
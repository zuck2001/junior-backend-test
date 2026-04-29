-- Fetch products with price between 50 and 200
-- Ordered by price ASC with pagination (10 per page)

SELECT *
FROM products
WHERE price BETWEEN 50 AND 200
ORDER BY price ASC
LIMIT 10 OFFSET 0;

-- Page 2 example
-- LIMIT 10 OFFSET 10;
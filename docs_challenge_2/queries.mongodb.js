// Fetch products by category "Electronics"
// Sorted by price DESC with pagination (5 per page)

db.products.find({ category: "Electronics" })
    .sort({ price: -1 })
    .limit(5)
    .skip(0);

// Page 2 example
// .skip(5);
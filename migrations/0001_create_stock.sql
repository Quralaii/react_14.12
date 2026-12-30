CREATE TABLE stock (
  product_id INTEGER PRIMARY KEY,
  qty        INTEGER NOT NULL
);

-- Начальные остатки взяты из списка товаров (startStock в прежнем src/products.ts)
INSERT INTO stock (product_id, qty) VALUES
  (1, 40),
  (2, 25),
  (3, 120),
  (4, 80),
  (5, 12),
  (6, 18);

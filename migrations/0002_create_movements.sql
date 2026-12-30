-- Журнал движений: что реально изменилось в stock.qty
CREATE TABLE movements (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id INTEGER NOT NULL,
  delta      INTEGER NOT NULL,  -- +1, -5: на сколько изменился остаток на самом деле
  created_at TEXT    NOT NULL   -- UTC, ISO: 2026-12-30T15:43:04Z
);

CREATE INDEX movements_product_idx ON movements (product_id, id DESC);

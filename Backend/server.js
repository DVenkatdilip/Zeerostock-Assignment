const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

/* ------------------ SAMPLE DATA ------------------ */
const inventoryData = [
  { id:1, productName:"Chair", category:"Furniture", price:100, supplier:"ABC" },
  { id:2, productName:"Table", category:"Furniture", price:300, supplier:"XYZ" },
  { id:3, productName:"Laptop", category:"Electronics", price:50000, supplier:"TechCorp" },
  { id:4, productName:"Pen", category:"Stationery", price:10, supplier:"OfficeCo" },
  { id:5, productName:"Phone", category:"Electronics", price:20000, supplier:"MobileHub" }
];

app.get('/', (req, res) => {
  res.send("API is running");
});

/* ------------------ PART A: SEARCH API ------------------ */
app.get('/search', (req, res) => {
  let { q, category, minPrice, maxPrice } = req.query;

  let results = [...inventoryData];

  if (minPrice && maxPrice && Number(minPrice) > Number(maxPrice)) {
    return res.status(400).json({ message: "Invalid price range" });
  }

  if (q) {
    results = results.filter(item =>
      item.productName.toLowerCase().includes(q.toLowerCase())
    );
  }

  if (category) {
    results = results.filter(item =>
      item.category.toLowerCase() === category.toLowerCase()
    );
  }

  if (minPrice) {
    results = results.filter(item => item.price >= Number(minPrice));
  }

  if (maxPrice) {
    results = results.filter(item => item.price <= Number(maxPrice));
  }

  res.json(results);
});

/* ------------------ PART B: DATABASE APIs ------------------ */

// Create Supplier
app.post('/supplier', (req, res) => {
  const { name, city } = req.body;

  db.run(
    "INSERT INTO suppliers (name, city) VALUES (?, ?)",
    [name, city],
    function(err) {
      if (err) return res.status(500).json(err);
      res.json({ id: this.lastID });
    }
  );
});

// Create Inventory
app.post('/inventory', (req, res) => {
  const { supplier_id, product_name, quantity, price, category } = req.body;

  if (quantity < 0) return res.status(400).json({ message: "Quantity must be >= 0" });
  if (price <= 0) return res.status(400).json({ message: "Price must be > 0" });

  db.get("SELECT * FROM suppliers WHERE id = ?", [supplier_id], (err, supplier) => {
    if (!supplier) return res.status(400).json({ message: "Invalid supplier_id" });

    db.run(
      "INSERT INTO inventory (supplier_id, product_name, quantity, price, category) VALUES (?, ?, ?, ?, ?)",
      [supplier_id, product_name, quantity, price, category],
      function(err) {
        if (err) return res.status(500).json(err);
        res.json({ id: this.lastID });
      }
    );
  });
});

// Get Inventory
app.get('/inventory', (req, res) => {
  db.all("SELECT * FROM inventory", [], (err, rows) => {
    res.json(rows);
  });
});

// Grouped Query
app.get('/inventory-summary', (req, res) => {
  db.all(`
    SELECT s.name,
    SUM(i.quantity * i.price) AS total_value
    FROM suppliers s
    JOIN inventory i ON s.id = i.supplier_id
    GROUP BY s.id
    ORDER BY total_value DESC
  `, [], (err, rows) => {
    res.json(rows);
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
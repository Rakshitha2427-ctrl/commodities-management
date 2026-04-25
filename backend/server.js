const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

// Temporary in-memory product list
let products = [
  { id: 1, name: "Laptop", price: 50000 },
  { id: 2, name: "Mouse", price: 500 },
];

// GET all products
app.get("/products", (req, res) => {
  res.json(products);
});

// ADD a new product
app.post("/products", (req, res) => {
  const newProduct = { id: Date.now(), ...req.body };
  products.push(newProduct);
  res.json(newProduct);
});

// UPDATE a product
app.put("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const index = products.findIndex((p) => p.id === id);
  if (index !== -1) {
    products[index] = { id, ...req.body };
    res.json(products[index]);
  } else {
    res.status(404).json({ error: "Product not found" });
  }
});

// DELETE a product
app.delete("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  products = products.filter((p) => p.id !== id);
  res.json({ message: "Product deleted" });
});

// LOGIN route
app.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  if (email === "manager@slooze.com" && password === "1234") {
    res.json({ role: "Manager" });
  } else if (email === "keeper@slooze.com" && password === "1234") {
    res.json({ role: "StoreKeeper" });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

app.listen(5000, () => {
  console.log("Backend running on http://localhost:5000");
});

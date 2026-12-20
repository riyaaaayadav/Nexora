const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;
const ORDERS_FILE = path.join(__dirname, "orders.json");

app.use(cors());
app.use(express.json());

function readOrders() {
  try {
    return JSON.parse(fs.readFileSync(ORDERS_FILE, "utf8"));
  } catch {
    return [];
  }
}

// Save a new order
app.post("/api/orders", (req, res) => {
  const order = req.body;

  if (!order || !order.name || !order.items || order.items.length === 0) {
    return res.status(400).json({ message: "Invalid order" });
  }

  const orders = readOrders();
  const newOrder = { id: Date.now(), ...order, createdAt: new Date().toISOString() };
  orders.push(newOrder);
  fs.writeFileSync(ORDERS_FILE, JSON.stringify(orders, null, 2));

  res.status(201).json({ message: "Order saved", orderId: newOrder.id });
});

// See all saved orders
app.get("/api/orders", (req, res) => {
  res.json(readOrders());
});

app.listen(PORT, () => {
  console.log("Server running on http://localhost:" + PORT);
});
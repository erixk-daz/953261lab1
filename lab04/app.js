import express from "express";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { logger } from "./logger.js";

const menu = JSON.parse(await readFile(new URL("./data/menu.json", import.meta.url), "utf8"));
const shop = JSON.parse(await readFile(new URL("./data/shop.json", import.meta.url), "utf8"));
let orders = [];
let nextId = 1;

export const app = express();
app.use(logger);

app.get("/api/hello", (req, res) => {
  res.json({ message: "Sawasdee from Kad Café" });
});

// Task 1: serve the public page and assets.
app.use(express.static(new URL("./public", import.meta.url).pathname));
// Task 5a: parse JSON bodies before routes that read req.body.
app.use(express.json());

// Task 2
app.get("/api/shop", (req, res) => {
  res.json(shop);
});
// // Task 3
app.get("/api/menu", (req, res) => {
  const { category } = req.query;
  res.json(category ? menu.filter((item) => item.category === category) : menu);
});

// Task 4
app.get("/api/menu/:id", (req, res) => {
  const item = menu.find((entry) => entry.id === req.params.id);
  if (!item) return res.status(404).json({ error: `No menu item with id ${req.params.id}` });
  res.json(item);
});



// Task 5b
app.post("/api/orders", (req, res) => {
  const { itemId, qty } = req.body ?? {};
  const item = menu.find((entry) => entry.id === itemId);
  if (!item) return res.status(400).json({ error: `No menu item with id ${itemId ?? "(missing)"}` });
  if (!Number.isInteger(qty) || qty < 1) {
    return res.status(400).json({ error: "Quantity must be a whole number of 1 or more" });
  }
  const order = { id: nextId, itemId, name: item.name, qty, total: item.price * qty };
  nextId += 1;
  orders.push(order);
  res.status(201).json(order);
});

// Task 6
app.get("/api/orders", (req, res) => res.json(orders));


// Task 8: delete one order by its numeric id.
app.delete("/api/orders/:id", (req, res) => {
  const index = orders.findIndex((order) => order.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: `No order with id ${req.params.id}` });
  orders.splice(index, 1);
  res.status(204).end();
});

// Task 7: keep the fallback last.
app.use("/api", (req, res) => {
  res.status(404).json({ error: `No route ${req.method} ${req.originalUrl}` });
});
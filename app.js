// 953261 Lab 5 — the Kad Café website: every page is built on the server with EJS.
// Write one task, save, and run  npm test.  Keep the order of the tasks in this file.

// 953261 Lab 5
import express from "express";
import { readFile } from "node:fs/promises";
import { logger } from "./logger.js";

const menu = JSON.parse(
  await readFile(new URL("./data/menu.json", import.meta.url), "utf8")
);

const shop = JSON.parse(
  await readFile(new URL("./data/shop.json", import.meta.url), "utf8")
);

export const app = express();

app.use(logger);
app.use(express.static("public"));

// Task 1a
app.set("view engine", "ejs");

// Task 1b
app.get("/", (req, res) => {
  res.render("home", {
    title: "Home",
    shop
  });
});


// Task 3 — GET /menu → render views/menu.ejs with { title: "Menu", items }
//          GET /menu?category=drink → only that category (the same filter as in Lab 4)
// TODO

app.get("/menu", (req, res) => {

    const category = req.query.category;

    let items = menu;

    if (category) {
        items = menu.filter(item => item.category === category);
    }

    res.render("menu", {
        title: "Menu",
        items
    });

});
// Task 4 — GET /menu/F01 → render views/item.ejs with { title: item.name, item }
//          unknown id    → status 404, render views/404.ejs with { title: "Not found" }
app.get("/menu/:id", (req, res) => {
  const item = menu.find(item => item.id === req.params.id);

  if (!item) {
    return res.status(404).render("404", {
      title: "Not found"
    });
  }

  res.render("item", {
    title: item.name,
    item
  });
});

// Task 6 (solo) — GET /about → render views/about.ejs with { title: "About", shop }
// TODO

app.get("/about", (req, res) => {
  res.render("about", {
    title: "About",
    shop
  });
});
// Task 5 — any other address → status 404, render views/404.ejs.  Keep it LAST.
// TODO
app.use((req, res) => {
  res.status(404).render("404", {
    title: "Not found"
  });
});
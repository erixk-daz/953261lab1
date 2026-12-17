# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | _Zwe Satt Aung_ |
| **Nickname** | _Erick |
| **Student ID** | 692115514 |
| **Section** | 701 |

## How to run

```bash
npm install
npm run warmup
npm test
npm start
```

## My API

| Request | Answer |
|---|---|
| `GET /` and public files | 200, serves the order page and assets |
| `GET /api/shop` | 200, shop object |
| `GET /api/menu` | 200, all menu items |
| `GET /api/menu?category=drink` | 200, items in that category |
| `GET /api/menu/:id` | 200, item; 404 if unknown |
| `POST /api/orders` | 201, saved order; 400 for invalid item or quantity |
| `GET /api/orders` | 200, all saved orders |
| Other `/api` paths | 404, JSON error |
| `DELETE /api/orders/:id` | 204 if deleted; 404 if the order is unknown|

## Screenshot

![alt text](<Screenshot 2569-12-17 at 16.29.35-1.png>)

## What I learned today

_In your own words: what is the difference between 400 and 404? Why are your orders gone after a restart?_

## AI-use statement
i used it to understand everything


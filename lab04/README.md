# 953261 Lab 4 — Kad Café Server (Node.js + Express 5)

| | |
|---|---|
| **Name** | _your full name_ |
| **Nickname** | _your nickname_ |
| **Student ID** | _6xxxxxxxx_ |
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
| `DELETE /api/orders/:id` | To complete for the solo Task 8 |

## Screenshot

Take a screenshot after ordering two items and save it as `screenshot.png` in this folder.

## What I learned today

_In your own words: what is the difference between 400 and 404? Why are your orders gone after a restart?_

## AI-use statement

Used OpenAI Codex to help fix the Part B warm-up and implement Tasks 1–7. Task 8 remains for me to complete and explain.

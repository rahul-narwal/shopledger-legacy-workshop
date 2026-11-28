# ShopLedger

## Stack

- Node.js with Express and `body-parser`
- Browser client in `public/`
- JSON persistence in `data/db.json`
- Node's built-in test runner (`node --test`)

## Module map

- `server.js` configures Express and mounts the API routers.
- `routes/` handles products, orders, customers, and reports.
- `lib/` holds pricing, tax, inventory, order, ledger, invoice, date, report, coupon, and persistence logic.
- `config.js` contains the shop, tax, inventory, and coupon configuration.
- `data/db.json` is the application database.

## Commands

- `npm start` starts the local server.
- `node --test` runs tests.

## Rules

- Write characterization tests before changing behavior.
- Change only the module covered by the ticket.
- Tests must never read from or write to `data/db.json`.
- Do not add dependencies.

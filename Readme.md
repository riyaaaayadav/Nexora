# Nexora

Nexora is a small online shopping website with a working cart, checkout and order storage. I built it as part of my web development internship.

## Features

- Product listing with category filter and search
- Shopping cart (add, remove, change quantity)
- Checkout form with validation (name, email, phone, address, city, PIN code)
- Node.js + Express backend that saves orders in `orders.json`
- Thank You page that shows the order number
- Admin page that lists all saved orders

## Built with

- HTML, CSS, JavaScript
- Node.js, Express, CORS

## Project structure

```
Nexora/
├── frontend/      index.html, script.js, style.css
├── backened/      server.js, package.json
├── checkout.html, checkout.css, checkout.js
├── thankyou.html
└── admin.html
```

## How to run

1. Install [Node.js](https://nodejs.org).
2. Start the backend:
   ```
   cd backened
   npm install
   node server.js
   ```
   The server runs at http://localhost:3000.
3. Open `frontend/index.html` in your browser (or use Live Server).
4. Add products to the cart, go to checkout and place an order.
5. Click "Admin: View Orders" in the footer to see all saved orders.

## Notes

- The server must be running for "Place Order" and the admin page to work.
- Orders are stored in a JSON file, which is fine for learning but not for a real shop.
- The admin page has no login yet.
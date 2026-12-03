# Nisant Tex (Little Loom) — Kids Fashion Store

Full-stack kids fashion e-commerce storefront and studio admin portal built with HTML, CSS, JavaScript, Node.js, Express, and MongoDB.

## Project Structure

- `customer/` — Customer storefront (`index.html`, `boys.html`, `girls.html`, `product.html`, `booking.html`, `chat.html`, `css/styles.css`, `js/app.js`, `images/logo.jpg`)
- `admin/` — Store studio admin portal (`login.html`, `dashboard.html`, `products.html`, `add-product.html`, `bookings.html`, `customers.html`, `chat.html`, `css/admin.css`, `js/admin.js`)
- `backend/` — Express API server, MongoDB/Mongoose models, JWT auth, routes, and scheduled jobs (`server.js`, `models/`, `routes/`, `middleware/`, `jobs/`)
- `database/` — MongoDB database notes

## Local Setup

1. Install **Node.js (v18+)** and **MongoDB**.
2. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Configure environment variables:
   - Copy `backend/.env.example` to `backend/.env` and set `MONGODB_URI`, `JWT_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD`.
4. Start the server:
   ```bash
   cd backend
   npm start
   ```
5. Open in your browser:
   - **Customer Store**: `http://localhost:5000/customer/index.html`
   - **Admin Portal**: `http://localhost:5000/admin/login.html`

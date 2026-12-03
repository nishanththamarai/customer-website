# Little Loom Backend

Node.js and Express API for the customer and admin websites. MongoDB is used for users, products, bookings, and chat messages.

## Setup

1. Install Node.js 18 or newer and MongoDB.
2. From this directory run `npm install`.
3. Copy `.env.example` to `.env` and change `JWT_SECRET`, `ADMIN_PASSWORD`, and the MongoDB URI if needed.
4. Start the API with `npm run dev` or `npm start`.

The API runs on `http://localhost:5000` by default. Check `GET /api/health` to verify the process and database state.

## Main endpoints

- `POST /api/auth/register` and `POST /api/auth/login`
- `GET /api/products`, `GET /api/products/:id`
- `POST /api/products`, `PATCH /api/products/:id`, `DELETE /api/products/:id` (admin)
- `POST /api/bookings`, `GET /api/bookings/mine`, `GET /api/bookings` (admin)
- `PATCH /api/bookings/:id/status` (admin)
- `GET /api/customers`, `GET /api/customers/me`, `PATCH /api/customers/me`
- `GET /api/chat/:conversationId`, `POST /api/chat`
- `PATCH /api/chat/:conversationId/read` (admin)

Protected requests use `Authorization: Bearer <jwt>`. Product deletion archives the product by setting `active` to false. The scheduled job archives products whose `expiresAt` has passed.

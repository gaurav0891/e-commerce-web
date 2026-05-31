# E-Commerce Backend API

REST API built with Node.js, Express.js & MongoDB.

## Tech Stack
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs

## Setup
1. Clone the repo
2. Run `npm install`
3. Create `.env` file:
MONGO_URI=mongodb://localhost:27017/ecommerce_db
JWT_SECRET=your_secret_key
PORT=5000
4. Run `npm run dev`

## API Endpoints
| Method | Endpoint | Access |
|--------|----------|--------|
| POST | /api/auth/register | Public |
| POST | /api/auth/login | Public |
| GET | /api/products | Public |
| POST | /api/products | Admin |
| POST | /api/orders | Private |
| GET | /api/orders/myorders | Private |
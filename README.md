# DailyLagbe 🛒

DailyLagbe is a full-stack grocery storefront for Dhaka, Bangladesh. It uses Next.js App Router, TypeScript, Tailwind CSS, Prisma, and SQLite.

## Local setup

```bash
npm install
cp .env.example .env
npx prisma db push
npm run seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The admin portal is at `/admin`; the default development password is `admin123` (change `ADMIN_PASSWORD` in `.env`).

## Features

- Responsive storefront with category browsing, text search, product detail pages, and BDT pricing.
- Client-side cart persisted in `localStorage`, quantity controls, and checkout.
- Dhaka delivery areas with per-area delivery fees.
- Cash on Delivery, bKash, and Nagad payment method recording (online methods remain pending without a paid gateway).
- Prisma-backed order creation and lookup by order ID + phone, with delivery status tracking.
- Password-gated admin portal for product availability and order status management.
- Local SVG placeholder asset and emoji-forward product imagery; no unstable image hotlinks.

## API routes

- `GET /api/products?q=&category=`
- `GET /api/categories`
- `POST /api/orders`
- `GET /api/orders?orderId=&phone=`
- Admin product and order management routes under `/api/admin/*` (cookie authenticated).

## Quality checks

```bash
npm run lint
npx tsc --noEmit
npm run build
npx prisma db push && npm run seed
```

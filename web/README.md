# ShopIntel — Web Frontend (`web/`)

AI-powered Shopping Intelligence Platform frontend built with **Next.js 14+ (App Router)**, **TypeScript**, and **Tailwind CSS**.

## Features

- **Responsive Landing Page:** Core value proposition, live deal preview card, and architecture highlights.
- **Analytics & Tracking Console (`/dashboard`):** Real-time monitoring metrics, discount authenticity rating, all-time-low badges, and product tracking table.
- **Typed API Client (`src/lib/api/client.ts`):** Direct typed client connecting to the FastAPI backend at `/api/v1` (with backend health indicator).
- **TypeScript Domain Models (`src/types/api.ts`):** Aligned with the backend SQLAlchemy / Pydantic schemas.

---

## Getting Started

### 1. Prerequisites
- Node.js `v18+` (system currently runs `v24.15.0`)
- npm or bun

### 2. Install Dependencies
```bash
cd web
npm install
```

### 3. Configure Environment
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Default API endpoint: `http://localhost:8000/api/v1`.

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

- Public site: [http://localhost:3000/](http://localhost:3000/)
- Intelligence Dashboard: [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

---

## Build & Production Verification
```bash
npm run build
npm start
```

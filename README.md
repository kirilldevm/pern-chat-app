# PERN Chat App

A real-time chat application built with the PERN stack (PostgreSQL, Express, React, Node.js). Users can register, log in, start conversations, send messages, and see who's online—all powered by Socket.io for instant updates.

## Features

- **Authentication** — Register and login with JWT stored in HTTP-only cookies
- **Real-time messaging** — Send and receive messages instantly via Socket.io
- **Conversations** — Start private chats with other users
- **Online presence** — See which users are currently online
- **Responsive UI** — Built with React, Tailwind CSS, and DaisyUI

## Tech Stack

| Layer    | Technology                                                    |
| -------- | ------------------------------------------------------------- |
| Frontend | React, Vite, Tailwind CSS, DaisyUI, Zustand, Socket.io Client |
| Backend  | Express, Prisma 7, Socket.io                                  |
| Database | PostgreSQL                                                    |
| Auth     | JWT (HTTP-only cookies)                                       |

## Prerequisites

- Node.js 20+
- PostgreSQL database (local or cloud, e.g. [Neon](https://neon.tech))
- npm or pnpm

## Getting Started

### 1. Clone and install dependencies

```bash
git clone https://github.com/kirilldevm/pern-chat-app
cd pern-chat-app

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### 2. Database setup

```bash
cd backend
npx prisma generate
npx prisma migrate dev
```

### 3. Environment variables

Create `.env` files in both `backend/` and `frontend/` using the templates below.

### 4. Run the app

```bash
# Terminal 1 — Backend (port 3000)
cd backend && npm run dev

# Terminal 2 — Frontend (port 5173)
cd frontend && npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Environment Variables

### Backend (`backend/.env`)

| Variable       | Required | Description                                                                                           |
| -------------- | -------- | ----------------------------------------------------------------------------------------------------- |
| `PORT`         | No       | Server port. Default: `3000`                                                                          |
| `FRONTEND_URL` | No       | Frontend origin for CORS and Socket.io. Default: `http://localhost:5173`                              |
| `DATABASE_URL` | Yes      | PostgreSQL connection string. Format: `postgresql://user:password@host:port/database?sslmode=require` |
| `JWT_SECRET`   | Yes      | Secret key for signing JWT tokens. Use a long, random string in production                            |

**Example**

```env
PORT=3000
FRONTEND_URL=http://localhost:5173

DATABASE_URL="postgresql://user:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require"
JWT_SECRET="your-secure-random-secret-at-least-32-chars"
```

### Frontend (`frontend/.env`)

| Variable           | Required | Description                                                                        |
| ------------------ | -------- | ---------------------------------------------------------------------------------- |
| `VITE_BACKEND_URL` | No       | Backend API URL for Socket.io and direct fetches. Default: `http://localhost:3000` |

**Example**

```env
VITE_BACKEND_URL=http://localhost:3000
```

> **Note:** In development, the Vite dev server proxies `/api` to this URL. `VITE_BACKEND_URL` is mainly used for the Socket.io connection. For production, set it to your deployed backend URL.

---

## Project Structure

```
pern-chat-app/
├── backend/
│   ├── prisma/
│   │   └── schema.prisma    # Database models
│   ├── src/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── routes/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── socket/
│   │   └── index.ts
│   └── .env
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   └── zustand/
│   └── .env
└── README.md
```

## Scripts

### Backend

- `npm run dev` — Start with hot reload
- `npm start` — Start production server

### Frontend

- `npm run dev` — Start Vite dev server
- `npm run build` — Build for production
- `npm run preview` — Preview production build

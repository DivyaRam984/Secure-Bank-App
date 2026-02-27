# Secure Bank

A premium SaaS-style banking web application with a clean blue-and-white design, built as two separate applications: **Frontend** (React + Vite) and **Backend** (Node.js + Express).

---

## Prerequisites

- **Node.js** 18+ and npm
- **MySQL** (Aiven MySQL) — database is assumed to exist; the app creates the `User` table if missing

---

## Quick Start

### 1. Backend

```bash
cd backend
cp .env.example .env
# Edit .env and set PORT, JWT_SECRET, and DATABASE_URL (default Aiven URL is in .env.example)
npm install
npm run init-db
npm run dev
```

The API runs at **http://localhost:3001**.

### 2. Frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The app runs at **http://localhost:5173**. Use **Sign Up** and **Login** from the landing page; API requests are proxied to the backend.

---

## Project Structure

```
Banking App/
├── backend/                 # Node.js + Express API
│   ├── config/
│   │   └── database.js      # MySQL connection pool
│   ├── controllers/
│   │   └── authController.js
│   ├── routes/
│   │   └── authRoutes.js
│   ├── services/
│   │   ├── authService.js   # Hashing, JWT
│   │   └── userService.js  # User DB operations
│   ├── scripts/
│   │   └── initDb.js       # Create User table
│   ├── app.js
│   ├── server.js
│   └── package.json
├── frontend/                # React + Vite SPA
│   ├── src/
│   │   ├── api/
│   │   │   └── client.js    # register / login API calls
│   │   ├── pages/
│   │   │   ├── Landing.jsx
│   │   │   ├── SignUp.jsx
│   │   │   └── Login.jsx
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js       # Proxy /api -> backend
│   └── package.json
└── README.md
```

---

## API

| Method | Path       | Description |
|--------|------------|-------------|
| POST   | `/register` | JSON: `userName`, `email`, `phoneNumber`, `password`. Returns 201 + `{ "message": "Register Successful" }`. |
| POST   | `/login`    | JSON: `userName`, `password`. On success: 200 and sets HTTP-only cookie `AuthToken` (JWT). On failure: 401. |

---

## Database

**User table** (created by `npm run init-db` in backend):

| Column      | Type         | Notes              |
|------------|--------------|--------------------|
| UID        | INT, PK      | Auto-increment     |
| UName      | VARCHAR(255) | Unique             |
| UEmail     | VARCHAR(255) |                    |
| PhoneNumber| VARCHAR(50)  |                    |
| Password   | VARCHAR(255) | Bcrypt-hashed      |

---

## Running in Production

- **Backend:** Set `NODE_ENV=production`, a strong `JWT_SECRET`, and your production `DATABASE_URL`.
- **Frontend:** Run `npm run build` and serve the `dist/` folder. Set `VITE_API_URL` to your backend base URL so API calls go to the correct host (e.g. `https://api.yourbank.com`).

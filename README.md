# ArogyaNet-NE (Smart Health)

ArogyaNet-NE is a full-stack community health platform designed to support reporting, monitoring, and communication workflows for public health operations.

The project includes:
- A **React + Vite frontend** (`client/`)
- A **Node.js + Express backend API** (`server/`)
- Support for both **MongoDB** and **local JSON fallback data mode** on the backend

---

## Key Features

- Role-based authentication and protected routes
- Health/village report submission and tracking
- Alerts and announcements management
- User management for admin roles
- Support ticket/chat module
- Dashboard and stats endpoints
- Resources section for downloadable public health materials

---

## Tech Stack

### Frontend (`client`)
- React 19
- Vite
- React Router
- Recharts
- Leaflet / React-Leaflet
- Framer Motion

### Backend (`server`)
- Node.js
- Express
- MongoDB + Mongoose
- JWT authentication
- bcryptjs
- Nodemailer

---

## Project Structure

```text
ArogyaNet-NE/
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   └── public/
├── server/                 # Backend (Express API)
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── services/
│   └── data/               # Local JSON fallback data
└── README.md
```

---

## Prerequisites

- Node.js 18+ (recommended)
- npm
- (Optional) MongoDB connection string for persistent DB mode

---

## Getting Started

### 1) Clone and install dependencies

```bash
git clone <your-repo-url>
cd ArogyaNet-NE

cd server && npm install
cd ../client && npm install
```

### 2) Configure backend environment

Create `server/.env` with values like:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
NODE_ENV=development
```

> If `MONGODB_URI` is missing or MongoDB connection fails, the server automatically falls back to local JSON data mode.

### 3) Run the backend

```bash
cd server
npm run dev
```

Backend runs at: `http://localhost:5000`

### 4) Run the frontend

```bash
cd client
npm run dev
```

Frontend runs at: `http://localhost:5173`

---

## Available Scripts

### Server

From `server/`:

- `npm run dev` — start development server with nodemon
- `npm start` — start server with node

### Client

From `client/`:

- `npm run dev` — start Vite dev server
- `npm run build` — production build
- `npm run preview` — preview production build
- `npm run lint` — run ESLint

---

## API Base Routes

The backend exposes APIs under:

- `/api/auth`
- `/api/users`
- `/api/reports`
- `/api/contacts`
- `/api/alerts`
- `/api/support`
- `/api/stats`

---

## Deployment Notes

- Frontend supports static deployment (Vite build output in `client/dist`).
- Backend can be deployed as a Node service.
- CORS is configured for localhost and selected deployed frontend domains; update as needed in `server/index.js`.

---

## Contributing

1. Create a feature branch
2. Make your changes
3. Run lint/tests where applicable
4. Open a pull request with a clear description

---

## License

This project is currently unlicensed. Add a license file if you plan to distribute it publicly.

# EcoTrack — Smart Climate Action & Environmental Awareness Platform

**Tagline:** Small Daily Actions. Bigger Environmental Impact.  
**Theme:** UN Sustainable Development Goal 13 – Climate Action.

EcoTrack is a full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application that helps individuals track daily eco-friendly activities, earn Green Points, complete sustainability challenges, view personal analytics, and learn about climate action.

---

## Features

- **Public Landing & Climate Awareness**: Hero section, SDG 13 overview, featured activities, environmental tips, and searchable/filterable educational articles.
- **User Authentication**: Registration, login, logout, JWT authentication, bcryptjs password hashing, and protected routes.
- **Daily Green Activity Tracker**: Log, edit, delete, and filter self-reported eco-friendly activities (Tree Plantation, Save Water, Save Electricity, Cycling, Walking, Recycling, Reduce Plastic Usage) with optional photo upload and backend-calculated points.
- **Gamification**: Green Points, progress levels, daily streaks, and automatic achievement badges without duplicate rewards.
- **My Progress & Analytics**: Interactive Recharts visualizations (weekly bar chart, 30-day trend line chart, category distribution pie chart).
- **Green Challenges**: Join challenges, track daily progress, and earn bonus points upon completion.
- **Community Leaderboard**: Displays only users who opt in to public visibility; never exposes emails or private data.
- **User Profile**: Update name, toggle leaderboard visibility, and change password.
- **Secure Admin Panel**: Bootstrap admin via seed script; manage users, challenges, and awareness articles.

---

## Technology Stack

- **Frontend:** React.js, Vite, Tailwind CSS, React Router DOM, Lucide React, Recharts
- **Backend:** Node.js, Express.js, REST APIs, Multer, Helmet, Express Rate Limit
- **Database:** MongoDB, Mongoose
- **Authentication & Security:** JWT (`jsonwebtoken`), `bcryptjs`, CORS, ownership & role checks

---

## Folder Structure

```text
ecotrack/
├── client/                 # React + Vite + Tailwind CSS frontend
│   ├── src/
│   │   ├── components/     # Navbar, Footer, ProtectedRoute
│   │   ├── context/        # AuthContext
│   │   ├── pages/          # Home, Login, Register, Dashboard, Activities, Progress, Challenges, Leaderboard, Learn, Profile, Admin
│   │   ├── services/       # API fetch wrapper
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── vite.config.js
├── server/                 # Node.js + Express + MongoDB backend
│   ├── config/             # db.js
│   ├── controllers/        # auth, activity, challenge, leaderboard, article, profile, admin
│   ├── middleware/         # auth.js, upload.js
│   ├── models/             # User, Activity, Challenge, ChallengeProgress, Article
│   ├── routes/             # REST API routes
│   ├── services/           # pointsService.js
│   ├── tests/              # Automated backend tests
│   ├── utils/              # constants.js, seed.js
│   ├── app.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

---

## Installation & Setup

### 1. Install Dependencies
```bash
npm run install:all
```

### 2. Environment Setup
Copy `.env.example` to `server/.env` and update values if needed:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/ecotrack
JWT_SECRET=your_super_secret_jwt_key_change_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
ADMIN_NAME=EcoTrack Admin
ADMIN_EMAIL=admin@ecotrack.local
ADMIN_PASSWORD=Admin@123456
```

### 3. MongoDB Setup & Seed Data (Admin + Challenges + Articles)
Ensure MongoDB is running locally (or provide a MongoDB Atlas Free Tier URI in `server/.env`), then run:
```bash
npm run seed
```
This creates the bootstrap admin account (from `ADMIN_EMAIL` / `ADMIN_PASSWORD` in `.env`) and seeds initial challenges and climate awareness articles.

---

## Running the Application

### Run Both Frontend & Backend Together
```bash
npm run dev
```
- **Frontend:** `http://localhost:5173`
- **Backend:** `http://localhost:5000`

### Run Separately
- Backend only: `npm run server`
- Frontend only: `npm run client`

### Build Frontend for Production
```bash
npm run build
```

---

## Testing

Run the automated backend test suite (uses `mongodb-memory-server`):
```bash
npm test
```

---

## Free Deployment Guide (GitHub + MongoDB Atlas + Render + Vercel)

### 1. Push to GitHub
1. Create a new repository on GitHub (e.g. `ecotrack`).
2. Initialize git locally and push (`.gitignore` already excludes `.env`, `node_modules`, `dist`, and `server/uploads/`):
```bash
git init
git add .
git commit -m "Initial commit: EcoTrack MERN app"
git branch -M main
git remote add origin https://github.com/<your-username>/ecotrack.git
git push -u origin main
```

### 2. Set Up MongoDB Atlas (Free Tier)
1. Sign in to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free **M0** cluster.
2. Under **Database Access**, create a database user with a username and strong password.
3. Under **Network Access**, add `0.0.0.0/0` (Allow Access from Anywhere) so Render can connect.
4. Click **Connect -> Drivers** and copy your connection string:
   `mongodb+srv://<username>:<password>@<cluster>.mongodb.net/ecotrack?retryWrites=true&w=majority`

### 3. Deploy Backend on Render (Free Web Service)
1. Sign in to [Render](https://render.com) and click **New + -> Web Service**.
2. Connect your GitHub `ecotrack` repository.
3. Configure:
   - **Root Directory:** `server`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Add **Environment Variables**:
   - `NODE_ENV`: `production`
   - `MONGODB_URI`: your MongoDB Atlas connection string
   - `JWT_SECRET`: a long random secret string
   - `JWT_EXPIRE`: `7d`
   - `CLIENT_URL`: your Vercel URL (add after deploying Vercel, e.g. `https://ecotrack.vercel.app`)
   - `ADMIN_NAME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`: your admin bootstrap credentials
5. Deploy and copy your Render backend URL (e.g. `https://ecotrack-api.onrender.com`).
6. *(Optional)* In Render's **Shell** tab, run `npm run seed` once to create the admin account, challenges, and articles.

### 4. Deploy Frontend on Vercel (Free Hobby Plan)
1. Sign in to [Vercel](https://vercel.com) and click **Add New -> Project**.
2. Import your GitHub `ecotrack` repository.
3. Configure:
   - **Root Directory:** `client`
   - **Framework Preset:** `Vite`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Add **Environment Variable**:
   - `VITE_API_URL`: your Render backend URL (e.g. `https://ecotrack-api.onrender.com`)
5. Click **Deploy**. Once live, copy your Vercel URL and update `CLIENT_URL` on Render!

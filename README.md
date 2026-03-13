# Motherly 🤱

A full-stack web application designed as a compassionate AI companion for pregnant mothers and mothers with newborn babies. Motherly provides 24/7 support with pregnancy guidance, newborn care tips, nutrition advice, and emotional support powered by Google Gemini AI.

---

## Features

- **AI Chatbot** — Powered by Google Gemini, answers questions about pregnancy, baby care, breastfeeding, nutrition, development milestones, and postpartum health
- **User Authentication** — Secure register/login with JWT and bcrypt password hashing
- **User Profile** — Save and manage personal profile and pregnancy details
- **Dashboard** — Personalized dashboard for logged-in mothers
- **Responsive Design** — Mobile-friendly UI built with Tailwind CSS
- **MongoDB Atlas** — Cloud database for persistent user data

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router, Axios, Tailwind CSS, Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas (Mongoose ODM) |
| AI | Google Gemini API (`@google/genai`) |
| Auth | JWT (jsonwebtoken), bcryptjs |

---

## Project Structure

```
motherly-react/
├── client/                  # React frontend (Vite)
│   └── src/
│       ├── pages/           # Home, Login, Signup, Dashboard, Chatbot, Profile
│       ├── components/      # Navbar, Footer
│       └── contexts/        # AuthContext
├── server/                  # Node.js backend (Express)
│   ├── routes/              # auth.js, chatbot.js, profile.js
│   ├── models/              # User.js (Mongoose model)
│   ├── config/              # db.js (MongoDB connection)
│   └── server.js            # Entry point
├── .gitignore
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [MongoDB Atlas](https://www.mongodb.com/atlas) account (free tier)
- [Google Gemini API Key](https://aistudio.google.com/app/apikey) (free tier)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/motherly-react.git
   cd motherly-react
   ```

2. **Install server dependencies**
   ```bash
   cd server
   npm install
   ```

3. **Install client dependencies**
   ```bash
   cd ../client
   npm install
   ```

4. **Configure environment variables**

   Create `server/.env`:
   ```env
   PORT=5000
   JWT_SECRET=your_jwt_secret_here
   MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/motherly
   GEMINI_API_KEY=your_gemini_api_key_here
   NODE_ENV=development
   ```

### Running the App

Open **two terminals**:

**Terminal 1 — Start the backend server:**
```bash
cd server
npm run dev
```

**Terminal 2 — Start the frontend:**
```bash
cd client
npm run dev
```

- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |
| GET | `/api/auth/me` | Get current user (auth required) |
| POST | `/api/profile` | Save/update profile (auth required) |
| GET | `/api/profile` | Get profile (auth required) |
| POST | `/api/chatbot/message` | Send message to AI chatbot |
| POST | `/api/chatbot/reset` | Reset chat session |
| GET | `/api/health` | Health check |

---

## Environment Variables

| Variable | Description |
|---|---|
| `PORT` | Server port (default: 5000) |
| `JWT_SECRET` | Secret key for JWT token signing |
| `MONGODB_URI` | MongoDB Atlas connection string |
| `GEMINI_API_KEY` | Google Gemini API key |
| `NODE_ENV` | Environment (`development` / `production`) |

---

## License

This project is for academic purposes.

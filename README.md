# ✍️ SmartBlog — AI-Powered Blogging Platform

A full-stack blogging platform with Groq AI integration for content generation, summarization, and tag suggestions.

## 🛠️ Tech Stack
- **Backend**: Node.js + Express.js
- **Frontend**: Next.js 14 (App Router)
- **Database**: MongoDB Atlas
- **AI**: Groq API (Llama 3.3)
- **Auth**: JWT + bcrypt

## ✨ Features
- User Registration & Login with JWT authentication
- Full CRUD for blog posts (Create, Read, Update, Delete)
- Draft / Publish system
- AI blog content generation from a topic
- AI auto-summarization of blog posts
- AI tag suggestions
- Responsive lavender UI design

## 🚀 Setup Instructions

### Prerequisites
- Node.js v18+
- MongoDB Atlas account (free) — https://mongodb.com/atlas
- Groq API key (free) — https://console.groq.com

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/smart-blog-platform.git
cd smart-blog-platform
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` folder:
```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_min_32_characters
GROQ_API_KEY=your_groq_api_key
```

Start the backend:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

### 4. Open the App
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📡 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/auth/register | No | Register new user |
| POST | /api/auth/login | No | Login user |
| GET | /api/auth/me | Yes | Get current user |
| GET | /api/blogs/public | No | Get all published blogs |
| GET | /api/blogs/my | Yes | Get my blogs |
| POST | /api/blogs | Yes | Create blog |
| PUT | /api/blogs/:id | Yes | Update blog |
| DELETE | /api/blogs/:id | Yes | Delete blog |
| POST | /api/ai/generate | Yes | Generate blog content |
| POST | /api/ai/summarize | Yes | Summarize content |
| POST | /api/ai/suggest-tags | Yes | Suggest tags |

## 📁 Project Structure
```
smart-blog-platform/
├── backend/
│   ├── src/
│   │   ├── config/       # Database connection
│   │   ├── models/       # MongoDB schemas
│   │   ├── routes/       # API endpoints
│   │   └── middleware/   # JWT auth middleware
│   ├── server.js
│   └── package.json
└── frontend/
    ├── app/              # Next.js pages
    ├── components/       # Reusable UI components
    └── lib/              # API helper functions
```
# AI Employee Performance Analytics System

A complete MERN Stack project for AI-powered employee management. Features a clean, professional dashboard, employee CRUD operations, and AI-generated performance insights using the OpenRouter/OpenAI API.

## Features
- **Authentication**: Secure JWT-based Login & Signup with bcrypt password hashing.
- **Employee Management**: Full CRUD operations with search and filter capabilities.
- **Dashboard**: Minimal, neat analytics dashboard with Recharts visualizations.
- **AI Recommendations**: Get automated promotion, training, and feedback insights via OpenRouter API.

## Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Recharts, Lucide-React
- **Backend**: Node.js, Express.js, MongoDB Atlas, Mongoose
- **Authentication**: JWT, bcryptjs
- **AI Integration**: OpenRouter API (openai/gpt-3.5-turbo)

## Installation Guide

### Prerequisites
- Node.js installed
- MongoDB Atlas cluster set up
- OpenRouter API key

### 1. Clone the repository and setup directories
\`\`\`bash
git clone <repository_url>
cd AI_Employee_System
\`\`\`

### 2. Setup Backend
\`\`\`bash
cd backend
npm install
\`\`\`
Create a `.env` file in the `backend` directory based on `.env.example`:
\`\`\`env
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0...
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
\`\`\`
Start the backend server:
\`\`\`bash
npm start
\`\`\`

### 3. Setup Frontend
\`\`\`bash
cd ../frontend
npm install
\`\`\`
Create a `.env` file in the `frontend` directory:
\`\`\`env
VITE_API_URL=http://localhost:5000/api
\`\`\`
Start the frontend dev server:
\`\`\`bash
npm run dev
\`\`\`

## Deployment
This project is configured for seamless deployment on Render using the provided `render.yaml`. 
- Ensure you set your environment variables for both services in the Render Dashboard.
- The frontend uses `static` site hosting and redirects routes to `index.html`.

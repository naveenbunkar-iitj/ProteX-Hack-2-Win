# AI Wealth Coach for Gen Z

## Problem
Gen Z struggles with tracking expenses and making smart financial decisions.

## Solution
An AI-powered financial assistant that:
- Tracks expenses
- Analyzes spending habits
- Gives real-time financial advice

## Features
- Expense tracking system
- AI-based insights via OpenAI
- Interactive dashboard with charts
- Category-wise analytics
- Risk alert + savings prediction

## Tech Stack
- React
- Node.js
- Express
- MongoDB Atlas (optional fallback to in-memory)
- OpenAI API
- Recharts

## Project Structure
```
ai-wealth-coach/
├── client/
├── server/
├── docs/
├── .env.example
├── .gitignore
├── docker-compose.yml
├── README.md
└── package.json
```

## Root Scripts
```json
"scripts": {
  "client": "npm start --prefix client",
  "server": "node server/index.js",
  "dev": "concurrently \"npm run server\" \"npm run client\""
}
```

## Quick Start
1. Install dependencies:
   ```bash
   npm install
   npm install --prefix client
   npm install --prefix server
   ```
2. Copy environment template:
   ```bash
   cp .env.example .env
   ```
3. Run locally:
   ```bash
   npm run dev
   ```

## Deployment
### Backend (Render)
- Push code to GitHub
- Create a Render Web Service
- Build command: `npm install && npm install --prefix server`
- Start command: `node server/index.js`
- Environment Variables:
  - `OPENAI_KEY`
  - `MONGO_URI` (if used)
  - `CLIENT_ORIGIN`

### Frontend (Vercel)
- Import repository in Vercel
- Set root directory to `client`
- Add `REACT_APP_API_URL=https://your-backend.onrender.com`
- Deploy

## Live Demo
Frontend: https://prote-x-hack-2-win-client.vercel.app/ 
Backend: https://.onrender.com

## Future Scope
- UPI integration
- Auto expense detection (SMS parsing)
- Investment recommendations

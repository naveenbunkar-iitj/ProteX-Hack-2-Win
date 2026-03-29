# Architecture Overview

- **Client (React)**: Dashboard, AddExpense, and Insights pages with charts and animations.
- **Server (Express)**: REST API for expenses and AI insights.
- **Data Layer**: MongoDB Atlas via Mongoose with in-memory fallback.
- **AI Layer**: OpenAI chat completions endpoint for personalized financial guidance.

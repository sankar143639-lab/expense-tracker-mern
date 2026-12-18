# Expense Tracker (MERN)

A full-stack expense and income tracker built with Node.js, Express, MongoDB Atlas, and React (Vite).

## 1. Project Name and Description
**Expense Tracker** lets users record income and expenses, view live totals and balance, filter transactions by type, and delete entries backed by MongoDB Atlas.

## 2. Features and Functionality
- Create income and expense transactions with title, amount, type, and category.
- View live Income, Expenses, and Balance summary cards.
- Filter transactions by `ALL`, `INCOME`, or `EXPENSE`.
- Delete transactions and persist changes across page refreshes.

## 3. Technologies Used
- **Backend:** Node.js, Express, Mongoose, `cors`, `dotenv`
- **Frontend:** React, Vite
- **Database:** MongoDB Atlas
- **AI Tooling:** CodeZero

## 4. Application Architecture
- `backend/`: Express REST API (`server.js`, `models/Transaction.js`) on port `5000`.
- `frontend/`: React (Vite) SPA (`src/App.jsx`) on port `5173` calling `http://localhost:5000/api/transactions`.
- `screenshots/`: UI/verification screenshots.
- `CODED_LOG.md`: Log of CodeZero development tasks and verification.

## 5. Setup and Installation Instructions
1. Clone the repository and open it in VS Code.
2. Backend setup:
   ```powershell
   cd backend
   npm install

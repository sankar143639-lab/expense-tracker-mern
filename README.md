# Expense Tracker (MERN)

A full-stack expense and income tracker built with Node.js, Express, MongoDB Atlas, and React (Vite) for the Frigga Cloud Software Developer Intern practical challenge.

## 1. Project Name and Description
**Expense Tracker** helps users record income and expenses, view live totals and balance, filter entries by transaction type, and delete records backed by persistent MongoDB Atlas storage.

## 2. Features and Functionality
- Create income and expense transactions with title, amount, type, and category.
- View real-time Income, Expenses, and Balance summary cards.
- Filter transactions by `ALL`, `INCOME`, or `EXPENSE`.
- Delete transactions and persist changes across page refreshes.
- Validate inputs and handle API errors cleanly, including `400` and `404` responses for invalid or missing IDs.

## 3. Technologies Used
- **Frontend:** React, Vite
- **Backend:** Node.js, Express, Mongoose, `cors`, `dotenv`
- **Database:** MongoDB Atlas
- **AI Development Tool:** Code0 (VS Code extension)

## 4. Application Architecture
- `backend/`: Express REST API (`server.js`, `models/Transaction.js`) on port `5000` exposing `/api/transactions` CRUD endpoints.
- `frontend/`: React (Vite) single-page application (`src/App.jsx`) on port `5173` calling `http://localhost:5000/api/transactions`.
- `screenshots/`: Verification screenshots of the running UI and workflows.
- `CODED_LOG.md`: Task-by-task log of Code0 usage, independent checks, and final outcomes.

## 5. Setup and Installation Instructions
1. Clone the repository and open it in VS Code:
   ```powershell
   git clone [https://github.com/sankar143639-lab/expense-tracker-mern.git](https://github.com/sankar143639-lab/expense-tracker-mern.git)
   cd expense-tracker-mern
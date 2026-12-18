# CodeZero Activity Log

## Task 1: Express CRUD & MongoDB Atlas Setup
- **Request:** Set up Express routes (`GET`, `POST`, `DELETE`) with Mongoose and CORS for `/api/transactions`.
- **Verification:** Tested `GET`, `POST`, and `DELETE` via `curl.exe` against `http://localhost:5000/api/transactions`.
- **Result:** Passed; transactions persisted in MongoDB Atlas and deleted cleanly.

## Task 2: Delete Route 400/404 Handling
- **Request:** Add ObjectId validation (`400`) and not-found handling (`404`) on `DELETE /api/transactions/:id`.
- **Verification:** Restarted `backend/server.js` and re-ran `curl.exe -X DELETE` on a test record.
- **Result:** Passed; returned JSON deletion confirmation and empty list after delete.

## Task 3: Vite + React Frontend Scaffolding
- **Request:** Scaffold the React UI in `frontend/` running on `http://localhost:5173`.
- **Verification:** Ran `npm create vite@latest` and `npm install`, then confirmed dev server startup.
- **Result:** Passed; app served on port 5173 with HMR.

## Task 4: Expense Tracker UI, Totals & Filtering
- **Request:** Build `frontend/src/App.jsx` with income/expense/balance cards, add form, `ALL`/`INCOME`/`EXPENSE` filters, and delete buttons.
- **Verification:** Added income (`101`) and expense (`100`) entries in the browser and checked totals and persistence.
- **Result:** Passed; UI rendered balance (`1.00`) and synced with backend.
-
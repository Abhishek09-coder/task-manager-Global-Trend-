# Full Stack Task Manager

A simple Task Manager application built with React (Vite) and Node.js (Express), fulfilling the core requirements and most bonus requirements of the Full Stack Developer Technical Assignment.

## Features Implemented
- **Core:** Create, Read, Update (Complete), Delete tasks. Loading and error states handled.
- **Bonus:** - Filter tasks (All / Active / Completed).
  - Edit existing task titles (Double click the task text to edit).
  - Persist tasks (Backend uses a local JSON file to persist data between restarts).
  - Basic backend tests using Jest & Supertest.

## Setup & Run Instructions

### 1. Start the Backend
Open a terminal and navigate to the `backend` folder:
\`\`\`bash
cd backend
npm install
npm start
\`\`\`
*(The API will run on http://localhost:5000)*

To run backend tests:
\`\`\`bash
npm test
\`\`\`

### 2. Start the Frontend
Open a new terminal and navigate to the `frontend` folder:
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`
*(The Vite app will start, usually on http://localhost:5173)*

## Assumptions & Trade-offs
- **Storage:** Used `fs` module to write to a `tasks.json` file on the backend instead of setting up a full database. This ensures simplicity, fast setup time, and achieves data persistence as requested.
- **Styling:** Kept CSS intentionally minimal using standard classes to focus on component structure and functionality over advanced visual design.
- **State Management:** Used standard React Context/State (`useState`) as the app size is too small to warrant Redux or Zustand.
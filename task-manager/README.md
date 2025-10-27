# Task Manager App (MERN)

A simple full-stack Task Manager built with React, Node, Express and MongoDB.

## Features
- User registration & login (JWT)
- Create / Read / Update / Delete tasks
- Mark tasks as Completed / Pending
- Simple responsive UI (React)

## Setup (local)
1. Start MongoDB locally or use Atlas and update `backend/.env`.
2. Backend:
   ```
   cd backend
   npm install
   npm run dev    # or `node server.js`
   ```
3. Frontend:
   ```
   cd frontend
   npm install
   npm start
   ```

## Notes
- The repo is scaffolded and ready for GitHub. Replace the placeholder `MONGO_URI` in backend/.env before running.

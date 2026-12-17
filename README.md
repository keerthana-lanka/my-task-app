# My Task App - AI Task Manager

Live: https://my-task-app-neon.vercel.app
GitHub: https://github.com/keerthana-lanka/my-task-app

## Features
- Add / Delete / Complete tasks
- Priority: High, Medium, Low
- Filter: All, Active, Completed
- AI Suggestion for each task
- Data saved in browser (localStorage)

## Tech Stack
- Frontend: React + Vite
- Backend: Node.js + Express (server.js)
- Deployment: Vercel

## How to Run
cd frontend
npm install
npm run dev

## API (Backend)
GET /api/tasks - Get all tasks
POST /api/tasks - Add task
DELETE /api/tasks/:id - Delete task
PUT /api/tasks/:id - Toggle complete
POST /api/ai-suggest - Get AI suggestion

## DB Schema
Task { _id, title, priority, completed }

## AI Tools Used
- Meta AI - for debugging and code fix
- Muse - for code help

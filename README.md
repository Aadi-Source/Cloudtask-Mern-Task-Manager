# CloudTask – Smart Task Management System

CloudTask is a small full-stack task management application built with the MERN stack. It helps users create, organise, search, filter, update and delete tasks from a responsive dashboard.

> Assessment project for the Software Developer Intern evaluation at Frigga Cloud Labs.

## Features

- Create, view, edit and delete tasks (CRUD).
- Set task priority: Low, Medium or High.
- Track status: Pending, In Progress or Completed.
- Search tasks by title or description.
- Filter tasks by status and priority.
- Dashboard statistics based on the current filtered task list.
- Form validation, API error responses and loading/empty states.
- MongoDB persistence through Mongoose.

## Technology

- MongoDB Atlas – database
- Express.js – REST API
- React.js + Vite – frontend
- Node.js – backend runtime
- Mongoose, dotenv, cors, lucide-react

## Architecture

```text
Browser (React + Vite :5173)
          |
          | HTTP / JSON
          v
Express REST API (:5000)
          |
          | Mongoose
          v
MongoDB Atlas
```

Backend follows a simple separation of concerns:
- `models/` – Mongoose schema and validation
- `controllers/` – request handling and business logic
- `routes/` – API route definitions
- `server.js` – app setup, middleware and database connection

## Prerequisites

- Node.js 18 or later and npm
- Git
- MongoDB Atlas account (or another MongoDB connection string)
- Visual Studio Code
- Code0 VS Code extension (required for the assessment's AI-tool activity log)

## Setup and run

### 1. Clone the repository

```bash
git clone YOUR_PUBLIC_GITHUB_REPOSITORY_URL
cd CloudTask
```

### 2. Configure MongoDB

Create a database user and allow your development IP address in MongoDB Atlas Network Access. Copy the connection string from **Connect → Drivers**.

Create `backend/.env` using `backend/.env.example` as a template:

```env
PORT=5000
MONGODB_URI=mongodb+srv://USERNAME:PASSWORD@YOUR_CLUSTER.mongodb.net/cloudtask?retryWrites=true&w=majority
CLIENT_URL=http://localhost:5173
```

Replace the placeholders. Do not commit `.env` or expose database credentials.

### 3. Start the backend

```bash
cd backend
npm install
npm run dev
```

The API starts at `http://localhost:5000` after MongoDB connects. Health check: `GET http://localhost:5000/api/health`.

### 4. Start the frontend

Open a second terminal at the project root:

```bash
cd frontend
npm install
```

Optionally create `frontend/.env` from `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

Then run:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## API reference

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/tasks` | List tasks; optional `search`, `status`, `priority` query parameters |
| POST | `/api/tasks` | Create a task |
| PATCH | `/api/tasks/:id` | Update task fields |
| DELETE | `/api/tasks/:id` | Delete a task |

Example create request:

```json
{
  "title": "Prepare project demo",
  "description": "Test the main user workflow",
  "priority": "High",
  "status": "Pending",
  "dueDate": "2026-12-24"
}
```

## Testing checklist

Before submission, manually verify the following in the running app and/or API client:

- [ ] Health endpoint returns a successful response.
- [ ] Create a task with a valid title; confirm it appears in MongoDB and UI.
- [ ] Try an empty or one-character title; confirm validation rejects it.
- [ ] Edit title, priority and status; confirm changes persist after refresh.
- [ ] Search by a word in the title and description.
- [ ] Filter by status and priority.
- [ ] Delete a task and confirm it is removed.
- [ ] Test an invalid task ID and a non-existing ID.
- [ ] Confirm the app displays a useful error if the API/database is unavailable.

## Known limitations

- No authentication or multi-user access control; this is a single-workspace assessment demo.
- No automated test suite is included in this starter version; the manual checklist above should be completed and actual results recorded before submission.
- Dashboard counts reflect the currently applied filters.
- Deployment is not configured; run locally unless you add and verify a deployment.

## Screenshots / demonstration

Add genuine screenshots of your running application to `screenshots/` and embed them here, for example:

```md
![CloudTask dashboard](screenshots/dashboard.png)
```

Only add screenshots after capturing the working application.

## AI development experience – Code0

The assessment requires Code0. Use the Code0 extension during development, review its suggestions, run the application and independently verify the resulting code. Replace the template below with your real activities and outcomes. Do not claim activities that you did not perform.

| Activity | What I asked Code0 to assist with | What I independently verified | Final outcome |
|---|---|---|---|
| 1. Architecture | Review the React/Express/Mongoose folder structure and suggest separation of concerns. | Checked imports, routes and responsibility of each folder. | [Record your actual result] |
| 2. React components | Help develop/review the task form and dashboard components. | Ran the UI, checked form validation and responsive layout. | [Record your actual result] |
| 3. REST API | Help create/review task CRUD endpoints. | Sent GET, POST, PATCH and DELETE requests and checked response codes. | [Record your actual result] |
| 4. MongoDB | Help review the Mongoose task schema and connection setup. | Created a task and confirmed the document in Atlas. | [Record your actual result] |
| 5. Debugging | Help investigate an error encountered during testing. | Reproduced the issue, applied a fix and reran the workflow. | [Record your actual result] |

## Author

Aaditya Sanjay Bhalerao

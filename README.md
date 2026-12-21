<<<<<<< HEAD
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
=======
# ☁️ CloudTask – Smart Task Management System

A full-stack task management application built using the **MERN Stack (MongoDB, Express.js, React.js and Node.js)**. CloudTask helps users create, organize, track, update and manage their daily tasks through a clean and responsive dashboard.

## 🚀 Project Overview

CloudTask is designed to simplify task management by providing an organized dashboard where users can manage tasks, monitor their progress, set priorities and track deadlines.

The application uses MongoDB Atlas for persistent data storage and a RESTful API built with Node.js and Express.js to connect the frontend and backend.

## ✨ Features

- **Task Management:** Create, view, edit and delete tasks.
- **Task Status:** Manage tasks using Pending, In Progress and Completed statuses.
- **Priority Management:** Assign Low, Medium and High priorities.
- **Search Functionality:** Search tasks by keywords.
- **Filtering:** Filter tasks by status and priority.
- **Due Dates:** Assign deadlines to tasks.
- **Dashboard:** View and manage tasks from a centralized interface.
- **Database Integration:** Store task information using MongoDB Atlas.
- **Responsive Interface:** Access the dashboard through a modern web interface.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Vite | Frontend development and build tool |
| Node.js | Backend runtime environment |
| Express.js | REST API development |
| MongoDB Atlas | Cloud database |
| Mongoose | MongoDB object data modelling |
| JavaScript | Application development |
| CSS | User interface styling |
| Git & GitHub | Version control and source code management |

## 🏗️ Project Architecture

```text
CloudTask/
│
├── backend/
│   ├── controllers/
│   │   └── taskController.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── TaskModal.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   ├── .env.example
│   ├── package.json
│   └── index.html
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

Install the following before running the application:

- Node.js (version 18 or later)
- npm
- Git
- MongoDB Atlas account
- Visual Studio Code (recommended)
>>>>>>> e2a64afabd3a933a5b9ba8aadeaf56b0c9069286

### 1. Clone the repository

```bash
<<<<<<< HEAD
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
=======
git clone https://github.com/YOUR_USERNAME/cloudtask-mern-task-manager.git
```

Navigate into the project:

```bash
cd cloudtask-mern-task-manager
```

### 2. Configure the Backend

Navigate to the backend directory:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend directory.

Add the following configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
```

Replace the MongoDB URI with your own MongoDB Atlas connection string.

Make sure your current IP address is allowed in MongoDB Atlas Network Access and your database user has appropriate permissions.

Start the backend:

```bash
npm run dev
```

The backend should start on:

`http://localhost:5000`

### 3. Configure the Frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:
>>>>>>> e2a64afabd3a933a5b9ba8aadeaf56b0c9069286

```bash
npm run dev
```

<<<<<<< HEAD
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
=======
Open the application in your browser:

`http://localhost:5173`

## 🔗 Backend API Endpoints

The application provides the following REST API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check backend health |
| GET | `/api/tasks` | Retrieve tasks |
| POST | `/api/tasks` | Create a new task |
| PATCH | `/api/tasks/:id` | Update an existing task |
| DELETE | `/api/tasks/:id` | Delete a task |

### Query Parameters

The task retrieval endpoint supports filtering and searching:

- `search` – Search tasks by keyword.
- `status` – Filter by task status.
- `priority` – Filter by task priority.

Example:

```http
GET /api/tasks?status=Pending&priority=High
```

## 🧪 Testing

The application was manually tested for the following functionalities:

- Task creation
- Task editing
- Task status updates
- Task deletion
- Search functionality
- Priority filtering
- Status filtering
- MongoDB Atlas data storage
- Data persistence after browser refresh

## 📸 Application Screenshots

Add your actual application screenshots to a `screenshots/` folder in the repository.

Suggested screenshots:

1. Dashboard overview
2. Add Task modal
3. Task list with different priorities
4. Task status management
5. Search and filtering functionality

After adding the images, you can display them here:

```markdown
![CloudTask Dashboard](screenshots/dashboard.png)

![Add Task Modal](screenshots/add-task.png)

![Task Management](screenshots/task-management.png)
```

## 🔒 Environment Variables and Security

- Keep database credentials inside `.env` files.
- Never commit `.env` files to GitHub.
- Use `.env.example` to document required configuration.
- Do not expose MongoDB passwords or private connection strings.

## 🔮 Future Enhancements

- User registration and authentication.
- Role-based access control.
- Task reminders and notifications.
- Advanced analytics and productivity reports.
- Task assignment and collaboration.
- Deployment using cloud infrastructure.

## 🎯 Project Objective

The objective of CloudTask is to demonstrate practical full-stack development skills, REST API integration, database connectivity, CRUD operations, frontend development and application testing using the MERN stack.

## 👨‍💻 Author

**Aaditya Sanjay Bhalerao**

Computer Engineering Student

GitHub: https://github.com/YOUR_USERNAME

---

⭐ If you find this project useful, consider giving it a star!

**Built with React, Node.js, Express.js and MongoDB.**
>>>>>>> e2a64afabd3a933a5b9ba8aadeaf56b0c9069286

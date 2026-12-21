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

### 1. Clone the repository

```bash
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

```bash
npm run dev
```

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

# Personal Task Manager API

A RESTful API for managing personal tasks with user authentication. Built with Node.js, Express, Sequelize ORM, and PostgreSQL.

---

## Features

- User registration and login with JWT-based authentication
- Create, read, update, and delete tasks
- Tasks belong to users (one-to-many relationship)
- Filter tasks by priority, status, and due date range
- Sort tasks by priority, due date, or multiple fields
- Secure endpoints with JWT token authorization
- Centralized error handling middleware

---

## Technologies Used

- Node.js
- Express.js
- Sequelize ORM
- PostgreSQL
- JWT for authentication
- bcrypt for password hashing
- dotenv for environment variables

---

## Project Structure

```

Personal-task-manager-api/
├── controllers/
│ ├── authController.js
│ └── taskController.js
├── middleware/
│ ├── authMiddleware.js
│ └── errorHandler.js
├── models/
│ ├── User.js
│ └── Task.js
├── routes/
│ ├── authRoutes.js
│ └── taskRoutes.js
├── config/
│ └── database.js
├── .env
├── app.js
└── package.json

```

---

### Folder Descriptions

- **config/**  
  Holds database configuration.  
- **controllers/**  
  Contains business logic for authentication and task operations.  
- **middleware/**  
  Reusable middleware (JWT auth, error handling).  
- **models/**  
  Sequelize models defining your data structures and relations.  
- **routes/**  
  Express route definitions mapping URLs to controller actions.  
- **frontend/**  
  A simple client to demonstrate API calls (HTML/JS).  
- **.env**  
  Environment variables (DB credentials, JWT secret).  
- **app.js**  
  Entry point: sets up Express, middleware, and starts the server.  
- **package.json**  
  Lists dependencies and scripts.  
- **README.md**  
  Project documentation.  

---

> ❓ For any questions or updates, please reach out to me at **jivanparatpure2002@gmail.com**.

---

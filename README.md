```md
# Tasks API (Node.js + MySQL)

A simple backend API for managing daily tasks.  
Includes task creation, status updates, deletion, and basic user authentication logic.

This project is built for backend practice and learning purposes.

---

## Features
- Create tasks with energy, difficulty, and time estimation
- Update task status (todo / doing / done)
- Delete tasks
- Fetch all tasks
- User registration with hashed passwords (bcrypt)
- User login with JWT access and refresh tokens (cookies)
- MySQL database integration
- Clean and minimal REST API

---

## Tech Stack
- Node.js
- Express
- MySQL
- mysql2
- JSON Web Token (JWT)
- bcrypt
- cookie-parser
- cors
- dotenv

---

## Project Structure

```

    tasks-api-node-mysql/
    ├── config/
    │   └── connection.js        # MySQL connection
    ├── server.js                # Express app and routes
    ├── package.json
    ├── package-lock.json
    ├── .env.example
    ├── .gitignore
    └── README.md

````

---

## Setup Instructions

### 1. Clone the repository
```bash
git clone <repository-url>
cd tasks-api-node-mysql
````

---

### 2. Install dependencies

```bash
npm install
```

---

### 3. Environment variables

Create a `.env` file based on `.env.example`.

Example:

```env
PORT=3000
ACCESS_SECRET=your_access_secret
REFRESH_SECRET=your_refresh_secret
```

---

### 4. Database

Make sure MySQL is running locally.

Required tables:

* `app` (tasks)
* `users`

Database connection is configured in:

```
config/connection.js
```

---

### 5. Run the server

```bash
npm start
```

Server will start at:

```
http://localhost:3000
```

---

## API Endpoints

### GET `/`

Returns all tasks.

---

### POST `/create`

Create a new task.

Body:

```json
{
  "title": "Read 10 pages",
  "energy": "low",
  "difficult": 3,
  "minutes": 25
}
```

---

### PUT `/update/:id`

Update task status.

Body:

```json
{
  "status": "doing"
}
```

---

### DELETE `/delete/:id`

Delete a task by id.

---

### POST `/register`

Register a new user.

Body:

```json
{
  "name": "Narek",
  "email": "narek@mail.com",
  "password": "123456"
}
```

---

### POST `/login`

Login user and receive JWT cookies.

Body:

```json
{
  "email": "narek@mail.com",
  "password": "123456"
}
```

---

## Notes

* Authentication logic is partially implemented for learning purposes.
* JWT access and refresh tokens are issued on login.
* Tasks endpoints are currently not protected.
* `.env` file should not be committed to GitHub.

---

## Future Improvements

* Protect task routes with auth middleware
* Implement refresh token endpoint
* Add user-task ownership
* Improve validation and error handling
* Add pagination and filtering

---

## Author

**Narek Melkumyan**

LinkedIn: https://www.linkedin.com/in/narek-melkumyan-60164a374/
```


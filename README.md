# Task Management REST API

## About the Project
This is a beginner-friendly REST API built using Node.js and Express.js. It allows users to create, view, update, and delete tasks.

Tasks are stored in an in-memory array, so the data resets when the server restarts.

## Technologies Used
- Node.js
- Express.js
- JavaScript
- Postman (for API testing)

## Features
- Get all tasks
- Get a task by ID
- Create a new task
- Update an existing task
- Delete a task
- Basic validation for required task fields
- Appropriate HTTP status codes

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate to the project folder:

   ```bash
   cd Task-Management-API
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node server.js
   ```

5. The server will run at:

   `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Get all tasks |
| GET | `/tasks/:id` | Get a task by ID |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/:id` | Update a task |
| DELETE | `/tasks/:id` | Delete a task |

## Sample Requests

### 1. Get All Tasks
**GET** `/tasks`

### 2. Create a Task
**POST** `/tasks`

Request Body:

```json
{
  "title": "Learn Java",
  "description": "Understand OOPs"
}
```

### 3. Update a Task
**PUT** `/tasks/1`

Request Body:

```json
{
  "title": "Learn Java",
  "description": "Practice OOPs",
  "status": true
}
```

### 4. Delete a Task
**DELETE** `/tasks/1`

## HTTP Status Codes

- `200 OK` – Request successful.
- `201 Created` – Task created successfully.
- `400 Bad Request` – Required fields are missing.
- `404 Not Found` – Task does not exist.

## Note
This project uses in-memory storage. Task data is temporary and is not stored in a database.
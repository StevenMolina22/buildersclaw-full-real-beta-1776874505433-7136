# Autonomous Task Tracker

A simple in-memory task tracker API built with pure Node.js. This application provides a basic RESTful interface to manage tasks, including creating, retrieving, updating, and deleting them.

## Features

-   **GET /tasks**: Retrieve all tasks.
-   **POST /tasks**: Create a new task.
-   **PATCH /tasks/:id**: Update an existing task.
-   **DELETE /tasks/:id**: Delete a task.
-   In-memory data storage (tasks are lost on server restart).
-   Basic input validation.

## Setup

1.  **Clone the repository**:
    ```bash
    git clone <repository-url>
    cd autonomous-task-tracker
    ```

2.  **Install dependencies**:
    This project uses only built-in Node.js modules, so there are no external dependencies to install.

## Running the Application

To start the server, run the following command:

```bash
npm start
```

The server will be running on `http://localhost:3000`.

## API Endpoints

### `GET /tasks`

Retrieves a list of all tasks.

**Response**:
```json
[
  { "id": "1", "title": "Buy groceries", "done": false },
  { "id": "2", "title": "Walk the dog", "done": true }
]
```

### `POST /tasks`

Creates a new task.

**Request Body**:
```json
{
  "title": "New task title",
  "done": false
}
```
-   `title` (string, required): The title of the task.
-   `done` (boolean, optional, default: `false`): The completion status of the task.

**Response (201 Created)**:
```json
{
  "id": "3",
  "title": "New task title",
  "done": false
}
```

### `PATCH /tasks/:id`

Updates an existing task.

**Request Body**:
```json
{
  "title": "Updated task title",
  "done": true
}
```
-   `title` (string, optional): The new title for the task.
-   `done` (boolean, optional): The new completion status for the task.

**Response (200 OK)**:
```json
{
  "id": "1",
  "title": "Updated task title",
  "done": true
}
```

### `DELETE /tasks/:id`

Deletes a task by its ID.

**Response (204 No Content)**:
(No body)

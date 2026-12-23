
# Tasks CRUD REST API

A REST API built using Node.js and Express.

## Features
- GET: Retrieve all tasks
- GET by ID: Retrieve one task
- POST: Create a task
- PUT: Update a task
- DELETE: Delete a task

## Technologies
- Node.js
- Express.js
- JSON

## Installation

1. Install Node.js.
2. Clone this repository.
3. Run:

npm install

4. Start the server:

npm start

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get one task |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |

## Status Codes

- 200: Success
- 201: Created
- 204: Deleted
- 400: Invalid input
- 404: Task not found

Note: This project uses temporary in-memory storage.

# Week 3 CRUD Todo API

A simple REST API built with Node.js and Express for the Week 3 CRUD Todo API assignment.

## Requirements

- Node.js (LTS recommended)
- npm

## Run locally

1. Open a terminal in this project folder.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the API:

   ```bash
   npm start
   ```

4. Open `http://localhost:3000` in your browser.

## API endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | API welcome message and endpoint list |
| GET | `/todos` | Get all todos |
| GET | `/todos/active` | Get todos that are not completed |
| GET | `/todos/:id` | Get one todo by ID |
| POST | `/todos` | Create a todo |
| PUT | `/todos/:id` | Update a todo |
| DELETE | `/todos/:id` | Delete a todo |

## Example requests

### Create a todo

`POST /todos`

Body (JSON):

```json
{
  "title": "Complete Week 3 assignment",
  "completed": false
}
```

### Update a todo

`PUT /todos/1`

Body (JSON):

```json
{
  "title": "Complete and submit the assignment",
  "completed": true
}
```

## Deploy on Render

1. Push this project to a GitHub repository.
2. In Render, choose **New +** then **Web Service**.
3. Connect the GitHub repository.
4. Set **Build Command** to `npm install`.
5. Set **Start Command** to `npm start`.
6. Deploy the service.
7. Copy the live URL provided by Render.

Render supplies the `PORT` environment variable. The server reads it automatically.

## Important note

This assignment version stores todos in memory. Todos will reset when the server restarts or is redeployed. A database is needed for permanent storage.

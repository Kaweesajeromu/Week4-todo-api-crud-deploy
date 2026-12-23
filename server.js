const express = require("express");

const app = express();
app.use(express.json());

// Simple in-memory storage for the assignment.
// Data resets whenever the server restarts.
let todos = [
  { id: 1, title: "Learn Node.js", completed: false },
  { id: 2, title: "Build a CRUD API", completed: true }
];
let nextId = 3;

// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Week 3 CRUD Todo API is running",
    endpoints: {
      getAll: "GET /todos",
      getActive: "GET /todos/active",
      getOne: "GET /todos/:id",
      create: "POST /todos",
      update: "PUT /todos/:id",
      delete: "DELETE /todos/:id"
    }
  });
});

// Get all todos
app.get("/todos", (req, res) => {
  res.json(todos);
});

// Get active (not completed) todos
app.get("/todos/active", (req, res) => {
  res.json(todos.filter(todo => !todo.completed));
});

// Get one todo by ID
app.get("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find(item => item.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  res.json(todo);
});

// Create a todo
app.post("/todos", (req, res) => {
  const { title, completed = false } = req.body;

  if (typeof title !== "string" || title.trim() === "") {
    return res.status(400).json({ error: "A non-empty title is required" });
  }

  if (typeof completed !== "boolean") {
    return res.status(400).json({ error: "completed must be true or false" });
  }

  const newTodo = {
    id: nextId++,
    title: title.trim(),
    completed
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// Update a todo
app.put("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const todo = todos.find(item => item.id === id);

  if (!todo) {
    return res.status(404).json({ error: "Todo not found" });
  }

  const { title, completed } = req.body;

  if (title !== undefined) {
    if (typeof title !== "string" || title.trim() === "") {
      return res.status(400).json({ error: "title must be a non-empty string" });
    }
    todo.title = title.trim();
  }

  if (completed !== undefined) {
    if (typeof completed !== "boolean") {
      return res.status(400).json({ error: "completed must be true or false" });
    }
    todo.completed = completed;
  }

  res.json(todo);
});

// Delete a todo
app.delete("/todos/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = todos.findIndex(item => item.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Todo not found" });
  }

  const deletedTodo = todos.splice(index, 1)[0];
  res.json({
    message: "Todo deleted successfully",
    todo: deletedTodo
  });
});

// Handle invalid JSON and other errors
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON request body" });
  }
  next(err);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Todo API running on port ${PORT}`);
});

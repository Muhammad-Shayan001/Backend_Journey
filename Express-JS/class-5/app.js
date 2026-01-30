const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory data store for Todos
let todos = [
    { id: 1, task: "Learn Express.js", completed: true },
    { id: 2, task: "Build a REST API", completed: false }
];

// 1. GET /todos - Get all todos
app.get('/todos', (req, res) => {
    res.status(200).json({
        message: "Todos retrieved successfully",
        data: todos
    });
});

// 2. GET /todos/:id - Get a specific todo by ID
app.get('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }

    res.status(200).json({
        message: "Todo retrieved successfully",
        data: todo
    });
});

// 3. POST /todos - Create a new todo
app.post('/todos', (req, res) => {
    const { task } = req.body;

    if (!task) {
        return res.status(400).json({ message: "Task field is required" });
    }

    const newTodo = {
        id: todos.length + 1,
        task: task,
        completed: false
    };

    todos.push(newTodo);

    res.status(201).json({
        message: "Todo created successfully",
        data: newTodo
    });
});

// 4. PUT /todos/:id - Update an existing todo
app.put('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);

    if (!todo) {
        return res.status(404).json({ message: "Todo not found" });
    }

    const { task, completed } = req.body;

    // Update fields if they are provided
    if (task !== undefined) todo.task = task;
    if (completed !== undefined) todo.completed = completed;

    res.status(200).json({
        message: "Todo updated successfully",
        data: todo
    });
});

// 5. DELETE /todos/:id - Delete a todo
app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = todos.findIndex(t => t.id === id);

    if (index === -1) {
        return res.status(404).json({ message: "Todo not found" });
    }

    const deletedTodo = todos.splice(index, 1);

    res.status(200).json({
        message: "Todo deleted successfully",
        data: deletedTodo[0]
    });
});

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const body_parser_1 = __importDefault(require("body-parser"));
const app = (0, express_1.default)();
const PORT = 3000;
app.use(body_parser_1.default.json());
let todos = [];
let currentId = 1;
// Get all todos
app.get('/todos', (req, res) => {
    res.json(todos);
});
// Add a todo
app.post('/todos', (req, res) => {
    const { task } = req.body;
    if (!task) {
        return res.status(400).json({ message: 'Task is required' });
    }
    const newTodo = { id: currentId++, task, completed: false };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});
// Update a todo
app.put('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { task, completed } = req.body;
    const todo = todos.find(t => t.id === id);
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    if (task !== undefined)
        todo.task = task;
    if (completed !== undefined)
        todo.completed = completed;
    res.json(todo);
});
// Delete a todo
app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    todos = todos.filter(t => t.id !== id);
    res.json({ message: 'Todo deleted' });
});
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

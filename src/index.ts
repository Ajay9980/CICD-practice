import express, { Request, Response } from 'express';
import bodyParser from 'body-parser';
import { Todo } from './types';

const app = express();
const PORT = 3000;

app.use(bodyParser.json());

let todos: Todo[] = [];
let currentId = 1;

// Get all todos
app.get('/todos', (req: Request, res: Response) => {
    res.json(todos);
});

// Add a todo
app.post('/todos', (req: Request, res: Response) => {
    const { task } = req.body;
    if (!task) {
        return res.status(400).json({ message: 'Task is required' });
    }
    const newTodo: Todo = { id: currentId++, task, completed: false };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

// Update a todo
app.put('/todos/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    const { task, completed } = req.body;
    const todo = todos.find(t => t.id === id);
    if (!todo) {
        return res.status(404).json({ message: 'Todo not found' });
    }
    if (task !== undefined) todo.task = task;
    if (completed !== undefined) todo.completed = completed;
    res.json(todo);
});

// Delete a todo
app.delete('/todos/:id', (req: Request, res: Response) => {
    const id = parseInt(req.params.id);
    todos = todos.filter(t => t.id !== id);
    res.json({ message: 'Todo deleted' });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

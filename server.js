require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json);

const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI;

mongoose.connect(MONGO, {useNewUrlParser: true, useUnifiedTopology: true})
    .then(() => console.log("MongoDB running"))
    .catch(err => console.err("MongoDB error", err));

//Modelo simple de ToDo
const todoSchema = new mongoose.Schema({
    title: {type: String, required: true},
    done: {type: Boolean, default: false},
    tags: [String],
    createdAt: {type: Date, default: Date.now}
});
const Todo = mongoose.model('Todo', todoSchema);

//Rutas básicas
app.get('/api/todos', async(req, res) => {
    const todos = await Todo.find().sort({createdAt: -1});
    res.json(todos);
});

app.post('/api/todos', async (req, res) => {
  const todo = new Todo(req.body);
  await todo.save();
  res.status(201).json(todo);
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
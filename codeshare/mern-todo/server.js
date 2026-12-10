const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let todoList = [];

app.get("/", (req, res) => {
    res.json({ todos: todoList });
});

app.post("/todos", (req, res) => {
    const { todo } = req.body;
    todoList.push(todo);
    res.json({ todos: todoList });
});

app.listen(5000, () => {
    console.log("Server running");
});
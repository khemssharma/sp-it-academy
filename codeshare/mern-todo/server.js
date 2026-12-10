const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let todoList = [];

app.get("/", (req, res) => {
    res.json({ todos: todoList });
});

app.post("/addTodo", (req, res) => {
    const { todo } = req.body;
    todoList.push(todo);
    res.json({ todos: todoList });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});
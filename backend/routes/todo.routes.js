const express = require("express");
const {
    allTodos,
    singalTodo,
    deleteTodo,
    get_addTodo,
    post_addTodo,
    get_updateTodo,
    put_updateTodo
} = require("../controller/todo.controller");
const routes = express.Router();

routes.get("/allTodos", allTodos);
routes.get("/singalTodo/:id", singalTodo);
routes.delete("/deleteTodo/:id", deleteTodo);
routes.get("/addTodo", get_addTodo);
routes.post("/addTodo", post_addTodo);
routes.get("/updateTodo/:id", get_updateTodo);
routes.put("/updateTodo/:id", put_updateTodo);

module.exports = routes;


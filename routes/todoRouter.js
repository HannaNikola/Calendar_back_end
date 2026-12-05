import express from "express";
import {
  getAllTodo,
  getOneTodo,
  createTodo,
  updateTodo,
  deleteTodo,
  deleteManyTodos,
} from "../controllers/todoControllers.js";
import { celebrate } from "celebrate";
import { createTodoSchema, updateTodoSchema, deleteManyTodosSchema } from "../schemas/todoSchema.js";
import tokenAuth from "../helpers/tokenAuth.js";

const todoRouter = express.Router();

todoRouter.get("/", tokenAuth, getAllTodo);
todoRouter.get("/:id", tokenAuth, getOneTodo);
todoRouter.post("/", tokenAuth, celebrate(createTodoSchema), createTodo);
todoRouter.patch(
  "/:id",
  tokenAuth,
  celebrate(updateTodoSchema),
  updateTodo
);
todoRouter.delete("/:id", tokenAuth, deleteTodo);
todoRouter.delete("/",tokenAuth, celebrate(deleteManyTodosSchema),deleteManyTodos)

export default todoRouter;

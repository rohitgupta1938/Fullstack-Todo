import { Response } from "express";
import { z } from "zod";
import { Todo } from "../models/Todo.js";
import { sendSuccess, sendError } from "../utils/responses.js";
import { AuthRequest } from "../middleware/auth.js";

const createTodoSchema = z.object({
  title: z.string().min(1, "Title is required").max(255),
  description: z.string().max(1000).optional(),
});

const updateTodoSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  description: z.string().max(1000).optional(),
  completed: z.boolean().optional(),
});

export async function getTodos(req: AuthRequest, res: Response): Promise<void> {
  try {
    if (!req.userId) {
      sendError(res, "User not authenticated", 401);
      return;
    }

    const todos = await Todo.find({ userId: req.userId }).sort({
      createdAt: -1,
    });
    sendSuccess(res, todos, "Todos retrieved successfully");
  } catch (error) {
    sendError(res, "Failed to retrieve todos", 500);
  }
}

export async function createTodo(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    if (!req.userId) {
      sendError(res, "User not authenticated", 401);
      return;
    }

    const { title, description } = createTodoSchema.parse(req.body);

    const todo = new Todo({
      userId: req.userId,
      title,
      description,
    });

    await todo.save();
    sendSuccess(res, todo, "Todo created successfully", 201);
  } catch (error) {
    if (error instanceof z.ZodError) {
      sendError(res, error.errors[0].message, 400);
    } else {
      sendError(res, "Failed to create todo", 500);
    }
  }
}

export async function updateTodo(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    if (!req.userId) {
      sendError(res, "User not authenticated", 401);
      return;
    }

    const { id } = req.params;
    const updates = updateTodoSchema.parse(req.body);

    const todo = await Todo.findOneAndUpdate(
      { _id: id, userId: req.userId },
      updates,
      { new: true, runValidators: true }
    );

    if (!todo) {
      sendError(res, "Todo not found", 404);
      return;
    }

    sendSuccess(res, todo, "Todo updated successfully");
  } catch (error) {
    if (error instanceof z.ZodError) {
      sendError(res, error.errors[0].message, 400);
    } else {
      sendError(res, "Failed to update todo", 500);
    }
  }
}

export async function deleteTodo(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    if (!req.userId) {
      sendError(res, "User not authenticated", 401);
      return;
    }

    const { id } = req.params;

    const todo = await Todo.findOne({
      _id: id,
      userId: req.userId,
    });

    if (!todo) {
      sendError(res, "Todo not found", 404);
      return;
    }

    if (todo.completed) {
      sendError(res, "Completed todos cannot be deleted", 400);
      return;
    }

    await todo.deleteOne();
    if (!todo) {
      sendError(res, "Todo not found", 404);
      return;
    }

    sendSuccess(res, null, "Todo deleted successfully");
  } catch (error) {
    sendError(res, "Failed to delete todo", 500);
  }
}

export async function toggleTodo(
  req: AuthRequest,
  res: Response
): Promise<void> {
  try {
    if (!req.userId) {
      sendError(res, "User not authenticated", 401);
      return;
    }

    const { id } = req.params;

    const todo = await Todo.findOne({ _id: id, userId: req.userId });

    if (!todo) {
      sendError(res, "Todo not found", 404);
      return;
    }

    todo.completed = !todo.completed;
    await todo.save();

    sendSuccess(res, todo, "Todo toggled successfully");
  } catch (error) {
    sendError(res, "Failed to toggle todo", 500);
  }
}

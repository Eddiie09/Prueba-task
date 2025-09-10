// Controlador de Task
import { Request, Response } from "express";
import { Task } from "../models/task.model";
import { randomUUID } from "crypto";

let tasks: Task[] = [];

// Crear una tarea
export const createTask = (req: Request, res: Response) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ message: "Title is required" });
  }

  const newTask: Task = {
    id: randomUUID(),
    title,
    completed: false,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  return res.status(201).json(newTask);
};

// Listar todas las tareas
export const getTasks = (_req: Request, res: Response) => {
  return res.status(200).json(tasks);
};

// Obtener una tarea por ID
export const getTaskById = (req: Request, res: Response) => {
  const { id } = req.params;
  const task = tasks.find((t) => t.id === id);

  if (!task) return res.status(404).json({ message: "Task not found" });

  return res.status(200).json(task);
};

// Actualizar una tarea
export const updateTask = (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title: title ?? tasks[taskIndex].title,
    completed: completed ?? tasks[taskIndex].completed,
  };

  return res.status(200).json(tasks[taskIndex]);
};

// Eliminar tarea
export const deleteTask = (req: Request, res: Response) => {
  const { id } = req.params;
  const taskIndex = tasks.findIndex((t) => t.id === id);

  if (taskIndex === -1) {
    return res.status(404).json({ message: "Task not found" });
  }

  tasks.splice(taskIndex, 1);
  return res.status(204).send();
};

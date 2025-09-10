import { Router } from "express";
import {
  getTasks,
  getTaskById,   // 👈 importamos
  createTask,
  updateTask,
  deleteTask,
} from "../controllers/task.controller";

const router = Router();

router.get("/", getTasks);
router.get("/:id", getTaskById); // 👈 aquí está el endpoint
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;

import express from "express";
import {
  createTask,
  getTasks,
  updateTask,
  deleteTask
} from "../controllers/taskController.js";

import { verifyToken, checkRole } from "../middleware/authMiddleware.js";

const router = express.Router();

// create task → admin & manager
router.post("/", verifyToken, checkRole(["admin", "manager"]), createTask);

// get tasks → all logged users
router.get("/", verifyToken, getTasks);

// update task → all users
router.put("/:id", verifyToken, updateTask);

// delete task → admin only
router.delete("/:id", verifyToken, checkRole(["admin"]), deleteTask);

export default router;
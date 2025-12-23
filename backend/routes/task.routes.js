import express from "express";
import { createTask, getTasks, updateTask, deleteTask } from "../controllers/task.controller.js";
import { protect } from "../middlewares/auth.middleware.js";
import { allowRoles } from "../middlewares/role.middleware.js";

const router = express.Router();

router.use(protect);

router.post("/", allowRoles("manager"), createTask);        // Manager creates task
router.get("/", getTasks);                                  // User gets their tasks
router.put("/:id", allowRoles("manager"), updateTask);      // Manager updates task
router.patch("/:id", updateTask);                           // User can update status
router.delete("/:id", allowRoles("manager"), deleteTask);   // Manager deletes task

export default router;

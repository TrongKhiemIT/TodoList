import express from "express";
import {
  creatTasks,
  deleteTask,
  editTasks,
  getAllTasks,
} from "../controller/tasks.controller.js";

const router = express.Router();

router.get("/", getAllTasks); //đường dẫn vào trang chính

router.post("/", creatTasks); //đường dẫn thêm việc cần làm

router.put("/:id", editTasks); //đường dẫn chỉnh sửa việc cần làm

router.delete("/:id", deleteTask); //đường dẫn xóa việc cần làm

export default router;

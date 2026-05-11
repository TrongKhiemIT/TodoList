import express from "express";
import taskRoute from "./routes/tasks.route.js";
import { connectDB } from "./config/database.js";
import dotenv from "dotenv";

dotenv.config();
const PORT = process.env.PORT;

const app = express();
app.use(express.json()); //Kiểm tra dử liệu có phải JSON không?

app.use("/api/tasks", taskRoute);

//Kết nối với database xong server mới được chạy
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running at port: ${PORT}`);
  });
});

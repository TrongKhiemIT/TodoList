import mongoose from "mongoose";

//Thiết kế cấu trúc cho data
const taskShema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true, //xóa các khoảng trắng thừa
    },
    status: {
      type: String,
      enum: ["active", "complete"], //Trạng thái là đã làm
      default: "active",
    },
    completedAT: {
      type: Date, //Quy định kiểu cho thời gian tạo
      default: null,
    },
  },
  {
    timestamps: true, //Tự động thêm thời gian tạo và sửa
  },
);

const Task = mongoose.model("Task", taskShema); //Từ shema đã định sẳn tạo một model tên Task
export default Task;

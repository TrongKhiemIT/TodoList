import Task from "../model/task.model.js";

//Thiết kế logic cho các router
export const getAllTasks = async (req, res) => {
  //Hiển thị
  try {
    const tasks = await Task.find().sort({ createdAt: 1 });
    res.status(200).json(tasks);
  } catch (error) {
    console.log("Lỗi khi gọi getAllTasks: ", error);
    res.status(500).json({ message: "Lỗi hệ thống" });
  }
};

export const creatTasks = async (req, res) => {
  //Tạo việc cần làm
  try {
    const { title } = req.body;
    const task = new Task({ title });

    const newTask = await task.save(); //Lưu Task mới vào database
    res.status(201).json(newTask);
  } catch (error) {
    console.log("Lỗi khi gọi creatTasks: ", error);
    res.status(500).json({ message: "Lỗi khi tạo" });
  }
};

export const editTasks = async (req, res) => {
  //Chỉnh sửa việc cần làm
  try {
    const { title, status, completedAt } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      {
        title,
        status,
        completedAt,
      },
      {
        new: true,
      },
    );
    if (!updatedTask) {
      return req.status(404).json({ message: "Việc làm không tồn tại" });
    }
    res.status(200).json(updatedTask);
  } catch (error) {
    console.log("Lỗi khi gọi editTasks: ", error);
    res.status(500).json({ message: "Lỗi khi chỉnh sửa" });
  }
};

export const deleteTask = async (req, res) => {
  //xóa việc làm
  try {
    const deleteTask = await Task.findByIdAndDelete(req.params.id);
    if (!deleteTask) {
      return req.status(404).json({ message: "Việc làm không tồn tại" });
    }
    res.status(200).json(deleteTask);
  } catch (error) {
    console.log("Lỗi khi gọi editTasks: ", error);
    res.status(500).json({ message: "Lỗi khi chỉnh xóa" });
  }
};

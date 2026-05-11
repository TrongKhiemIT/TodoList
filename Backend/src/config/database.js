import mongoose from "mongoose";

export const connectDB = async () => {
  //kết nối với database
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("Liên kết CSDL thành công");
  } catch (error) {
    console.error("Lỗi kết nối CSDL: ", error);
    process.exit(1); //thoát ra nếu kết nối không thành công
  }
};

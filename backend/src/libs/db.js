import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // @ts-ignore
    await mongoose.connect(process.env.MONGODB_CONNECTIONS_STRING);
    console.log("Kết nối CSDL thành công");
  } catch (error) {
    console.error("Lỗi khi kết nối CSDL:", error);
    process.exit(1);
  }
};

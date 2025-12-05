import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    hashedPassword: { type: String, required: true },
    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    displayName: { type: String, required: true, trim: true },
    avatarUrl: {
      type: String, // link CDN để hiển thị hình
      default: "",
    },
    avatarID: {
      type: String, // Cloudinary public_id để quản lý hình
      default: "",
    },
    bio: {
      type: String,
      maxlength: 500,
    },
    phone: {
      type: String,
      sparse: true, // Cho phép nhiều giá trị null nhưng không trùng lặp
    },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);

export default User;

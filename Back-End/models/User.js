const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    // 🔥 avatar (Base64 หรือ URL)
    avatar: {
      type: String,
      default: "",
    },

    // 🔥 reset password
    resetToken: String,
    resetTokenExpire: Date,
  },
  { timestamps: true } // 🔥 เพิ่ม createdAt / updatedAt
);

module.exports = mongoose.model("User", UserSchema);
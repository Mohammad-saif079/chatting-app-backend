import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    fullname: { type: String, required: true, trim: true },
    username: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, "Invalid email address"],
    },
    password: { type: String, required: true },
    profilePic: { type: String, default: "https://i.pravatar.cc/150?img=1" },
    bio: {
      type: String,
      maxlength: 160,
      default: "Hey there! I am using ChatApp 🚀",
    },
    status: { type: Boolean, default: true },
    isLogged: { type: Boolean, default: false },
    lastSeen: { type: Date, default: Date.now },
    contacts: [
      {
        userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        addedAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model("User", UserSchema);
export default User;

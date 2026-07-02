import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "username is required"],
    unique: [true, "username must be unique"],
  },
  email: {
    type: String,
    required: [true, "email is required"],
    unique: [true, "email must be unique"],
  },
  password: {
    type: String,
    required: [true, "password is required"],
    unique: [true, "password must be unique"],
  },
  role: {
    type: String,
  },
  department: {
    type: String,
  },
  refreshToken: {
    type: String,
    deafult: null,
  },
  resetOtp: {
    type: String,
    default: null,
  },

  resetOtpExpires: {
    type: Date,
    default: null,
  },
});

const userModel = mongoose.model("user", userSchema);

export default userModel;

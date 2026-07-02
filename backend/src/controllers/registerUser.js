import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import {
  generateRefreshToken,
  generateAccessToken,
} from "../../utils/token.js";

const registerUser = async (req, res) => {
  try {
    const data = req.body;
    const existingUser = await userModel.findOne({
      email: data.email,
    });
    if (existingUser) {
      return res.status(400).json({ message: "User is already registered." });
    }
    const hashedPassword = await bcrypt.hash(data.password, 10);
    const user = await userModel.create({
      username: data.username,
      email: data.email,
      password: hashedPassword,
      role: data.role,
      department: data.department,
    });
    const accessToken = generateAccessToken(user._id, user.role);
    const refreshToken = generateRefreshToken(user._id, user.role);
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    user.refreshToken = hashedRefreshToken;
    await user.save();
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false, // true in production
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(201).json({
      message: "Registered successfully",
      user: {
        username: user.username,
        email: user.email,
        role: user.role,
        department: user.department,
      },
      accessToken: accessToken,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: `Registration Failed` });
  }
};

export default registerUser;

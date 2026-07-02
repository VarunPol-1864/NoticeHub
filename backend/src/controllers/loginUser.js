import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import {
  generateRefreshToken,
  generateAccessToken,
} from "../../utils/token.js";

const loginUser = async (req, res) => {
  try {
    const data = req.body;
    const user = await userModel.findOne({
      email: data.email,
    });
    if (!user) {
      return res.status(404).json({ message: "User not registered." });
    }
    const isMatch = await bcrypt.compare(data.password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid password" });
    }
    const accessToken = generateAccessToken(user._id, user.role);
    const refreshToken = generateRefreshToken(user._id, user.role);
    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    user.refreshToken = hashedRefreshToken;
    await user.save();
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });
    res.status(200).json({
      message: "Logged In Successfully.",
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role,
        department: user.department,
      },
      accessToken,
    });
  } catch (err) {
    res.status(500).json({
      message: "Login Failed.",
    });
  }
};

export default loginUser;

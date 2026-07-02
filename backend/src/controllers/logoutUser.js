import userModel from "../models/userModel.js";
import config from "../config/config.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

export const logoutUser = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
      return res.status(400).json({
        message: "Refresh Token Not Found.",
      });
    }

    const decoded = jwt.verify(refreshToken, config.JWT_SECRET);

    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(404).json({
        message: "User Not Found.",
      });
    }

    const isValidRefreshToken = await bcrypt.compare(
      refreshToken,
      user.refreshToken,
    );

    if (!isValidRefreshToken) {
      return res.status(401).json({
        message: "Invalid Refresh Token.",
      });
    }

    user.refreshToken = null;
    await user.save();

    res.clearCookie("refreshToken", {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
    });

    res.status(200).json({
      message: "Logged Out Successfully.",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Logout Failed.",
    });
  }
};

export default logoutUser;

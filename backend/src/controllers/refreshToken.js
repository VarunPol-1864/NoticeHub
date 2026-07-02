import userModel from "../models/userModel.js";
import config from "../config/config.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";

import {
  generateAccessToken,
  generateRefreshToken,
} from "../../utils/token.js";

const refreshToken = async (req, res) => {
  try {
    // console.log("====================================");
    // console.log("REFRESH TOKEN API HIT");
    // console.log("====================================");

    const oldRefreshToken = req.cookies.refreshToken;

    // console.log("Cookie Exists:", !!oldRefreshToken);

    if (!oldRefreshToken) {
      // console.log("❌ Refresh Token Missing");

      return res.status(401).json({
        message: "Refresh Token Missing.",
      });
    }

    // console.log("Verifying Refresh Token...");

    const decoded = jwt.verify(oldRefreshToken, config.JWT_SECRET);

    // console.log("✅ JWT Verified");
    // console.log(decoded);

    // console.log("Finding User...");

    const user = await userModel.findById(decoded.id);

    // console.log("User Found:", !!user);

    if (!user) {
      // console.log("❌ User Not Found");

      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      });

      return res.status(404).json({
        message: "User Not Found.",
      });
    }

    // console.log("Refresh Token Stored:", !!user.refreshToken);

    if (!user.refreshToken) {
      // console.log("❌ No Refresh Token in DB");

      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      });

      return res.status(401).json({
        message: "Please Login Again.",
      });
    }

    // console.log("Comparing Refresh Tokens...");

    const isMatch = await bcrypt.compare(oldRefreshToken, user.refreshToken);

    // console.log("Refresh Token Match:", isMatch);

    if (!isMatch) {
      // console.log("❌ Refresh Token Mismatch");

      user.refreshToken = null;

      await user.save();

      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      });

      return res.status(401).json({
        message: "Invalid Refresh Token.",
      });
    }

    // console.log("Generating New Access Token...");

    const newAccessToken = generateAccessToken(user._id, user.role);

    // console.log("Generating New Refresh Token...");

    const newRefreshToken = generateRefreshToken(user._id, user.role);

    // // console.log("Hashing Refresh Token...");

    const hashedRefreshToken = await bcrypt.hash(newRefreshToken, 10);

    user.refreshToken = hashedRefreshToken;

    await user.save();

    // // console.log("Saved New Refresh Token");

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: false,
      sameSite: "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    // console.log("✅ Refresh Successful");

    return res.status(200).json({
      message: "Access Token Refreshed Successfully.",
      accessToken: newAccessToken,
    });
  } catch (err) {
    // console.log("====================================");
    // console.log("❌ REFRESH TOKEN ERROR");
    // console.log("Name:", err.name);
    // console.log("Message:", err.message);
    // console.log("====================================");

    if (err.name === "TokenExpiredError" || err.name === "JsonWebTokenError") {
      res.clearCookie("refreshToken", {
        httpOnly: true,
        secure: false,
        sameSite: "lax",
      });

      return res.status(401).json({
        message: "Refresh Token Expired or Invalid.",
      });
    }

    return res.status(500).json({
      message: "Something Went Wrong.Unable to refesh Access Token",
    });
  }
};

export default refreshToken;

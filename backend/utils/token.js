import config from "../src/config/config.js";
import jwt from "jsonwebtoken";
export const generateRefreshToken = (userId, userRole) => {
  return jwt.sign(
    {
      id: userId,
      role: userRole,
    },
    config.JWT_SECRET,
    {
      expiresIn: "7d",
    },
  );
};

export const generateAccessToken = (userId, userRole) => {
  return jwt.sign(
    {
      id: userId,
      role: userRole,
    },
    config.JWT_SECRET,
    {
      expiresIn: "15m",
    },
  );
};

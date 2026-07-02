import jwt from "jsonwebtoken";
import config from "../config/config.js";

const verifyToken = (req, res, next) => {
  try {
    // console.log("====================================");
    // console.log("VERIFY TOKEN");
    // console.log("====================================");

    // console.log("Authorization Header:");
    // console.log(req.headers.authorization);

    const token = req.headers.authorization?.split(" ")[1];

    // console.log("Extracted Token:");
    // console.log(token);

    if (!token) {
      console.log("❌ Access Token Missing");

      return res.status(401).json({
        message: "Access Token Missing.",
      });
    }

    const decoded = jwt.verify(token, config.JWT_SECRET);

    // console.log("✅ Token Verified");
    // console.log(decoded);

    req.user = {
      id: decoded.id,
      role: decoded.role,
    };

    next();
  } catch (err) {
    // console.log("====================================");
    // console.log("❌ ACCESS TOKEN FAILED");
    // console.log("Name:", err.name);
    // console.log("Message:", err.message);
    // console.log("====================================");

    return res.status(401).json({
      message: "Invalid Access Token.",
    });
  }
};

export default verifyToken;

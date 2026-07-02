import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";

const verifyOtp = async (req, res) => {
  try {
    const { email, otp, newPassword } = req.body;

    // 1. Find User
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found.",
      });
    }

    // 2. Check if OTP exists
    if (!user.resetOtp || !user.resetOtpExpires) {
      return res.status(400).json({
        message: "Please request a new OTP.",
      });
    }

    // 3. Check OTP Expiry
    if (Date.now() > user.resetOtpExpires.getTime()) {
      user.resetOtp = null;
      user.resetOtpExpires = null;

      await user.save();

      return res.status(400).json({
        message: "OTP has expired.",
      });
    }

    // 4. Compare OTP
    const isMatch = await bcrypt.compare(otp, user.resetOtp);

    if (!isMatch) {
      return res.status(400).json({
        message: "Invalid OTP.",
      });
    }

    // 5. Hash New Password
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    // 6. Update Password
    user.password = hashedPassword;

    // 7. Clear OTP
    user.resetOtp = null;
    user.resetOtpExpires = null;

    await user.save();

    // 8. Success
    res.status(200).json({
      message: "Password reset successfully.",
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Password reset failed.",
    });
  }
};

export default verifyOtp;

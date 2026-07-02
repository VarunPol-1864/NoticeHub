import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import { generateOTP } from "../services/otpService.js";
import { sendMail } from "../services/mailService.js";

const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    // 1. Find User
    const user = await userModel.findOne({ email });

    if (!user) {
      return res.status(404).json({
        message: "User not found, please Register!",
      });
    }

    // 2. Generate OTP
    const otp = generateOTP();

    // 3. Hash OTP
    const hashedOtp = await bcrypt.hash(otp, 10);

    // 4. Save OTP & Expiry
    user.resetOtp = hashedOtp;
    user.resetOtpExpires = new Date(Date.now() + 5 * 60 * 1000);

    await user.save();

    // 5. Send Email
    await sendMail(
      user.email,
      "NoticeHub Password Reset OTP",
      `Your OTP is ${otp}.\n\nIt is valid for 5 minutes.\n\nDo not share this OTP with anyone.`,
    );

    // 6. Response
    res.status(200).json({
      message: "OTP sent successfully.",
    });
  } catch (err) {
    console.error(err);

    res.status(500).json({
      message: "Failed to send OTP.",
    });
  }
};

export default forgotPassword;

import express from "express";
import { Router } from "express";
import registerUser from "../controllers/registerUser.js";
import loginUser from "../controllers/loginUser.js";
import logoutUser from "../controllers/logoutUser.js";
import refreshToken from "../controllers/refreshToken.js";
import validate from "../middleware/validate.js";
import forgotPassword from "../controllers/forgotPassword.js";
import verifyOtp from "../controllers/verifyOtp.js";
import resendOtp from "../controllers/resendOtp.js";
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  verifyOtpSchema,
  resendOtpSchema,
} from "../validations/auth.validation.js";

const authRouter = Router();

authRouter.post("/register", validate(registerSchema), registerUser);
authRouter.post("/login", validate(loginSchema), loginUser);
authRouter.post("/logout", logoutUser);
authRouter.post("/refresh-token", refreshToken);
authRouter.post(
  "/forgot-password",
  validate(forgotPasswordSchema),
  forgotPassword,
);
authRouter.post("/verify-otp", validate(verifyOtpSchema), verifyOtp);
authRouter.post("/resend-otp", validate(resendOtpSchema), resendOtp);
export default authRouter;

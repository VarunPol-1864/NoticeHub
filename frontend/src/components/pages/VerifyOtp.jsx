import { Link, useNavigate, useLocation } from "react-router-dom";
import api from "../api/api.jsx";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect } from "react";
import toast from "react-hot-toast";

const VerifyOtpSchema = z
  .object({
    otp: z
      .string()
      .min(1, "OTP is required")
      .length(6, "OTP must be exactly 6 digits"),

    password: z
      .string()
      .min(1, "New Password is required")
      .min(8, "Password must be at least 8 characters"),

    confirmPassword: z.string().min(1, "Confirm Password is required"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const VerifyOtp = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const email = location.state?.email || "";

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm({
    resolver: zodResolver(VerifyOtpSchema),
    defaultValues: {
      otp: "",
      password: "",
      confirmPassword: "",
    },
    mode: "onBlur",
  });

  useEffect(() => {
    if (!email) {
      toast.error("Please enter your email first.");
      navigate("/forgot-password");
    }
  }, [email, navigate]);

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  const onSubmit = async (data) => {
    try {
      const payload = {
        email,
        otp: data.otp,
        newPassword: data.password,
      };

      console.log(payload);

      const res = await api.post("/auth/verify-otp", payload);

      if (res.status === 200) {
        toast.success("Password reset successfully.");
        navigate("/login");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "OTP verification failed.");
    }
  };

  const handleResendOtp = async () => {
    try {
      const res = await api.post("/auth/resend-otp", {
        email,
      });

      if (res.status === 200) {
        toast.success("OTP resent successfully.");
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to resend OTP.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Section */}

        <div className="hidden md:flex flex-col justify-center bg-blue-600 text-white p-12">
          <h1 className="text-4xl font-bold mb-4">Verify OTP</h1>

          <p className="text-blue-100 leading-7">
            Enter the OTP sent to your registered email and choose a new
            password to regain access to your account.
          </p>
        </div>

        {/* Right Section */}

        <div className="p-8 md:p-10">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Reset Password</h2>

            <p className="text-gray-500 mt-2">
              Verify your OTP and create a new password.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Registered Email */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Registered Email
              </label>

              <input
                type="email"
                value={email}
                readOnly
                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-gray-100 text-gray-600 cursor-not-allowed"
              />
            </div>

            {/* OTP */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                OTP
              </label>

              <input
                type="text"
                maxLength={6}
                placeholder="Enter 6-digit OTP"
                {...register("otp")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-center tracking-[0.4em] text-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors.otp && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.otp.message}
                </p>
              )}
            </div>

            {/* New Password */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                New Password
              </label>

              <input
                type="password"
                placeholder="Enter new password"
                {...register("password")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm new password"
                {...register("confirmPassword")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />

              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Submit */}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition duration-300 disabled:bg-gray-400"
            >
              {isSubmitting ? "Verifying..." : "Reset Password"}
            </button>
          </form>

          {/* Resend OTP */}

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={handleResendOtp}
              className="text-blue-600 hover:underline font-medium"
            >
              Resend OTP
            </button>
          </div>

          {/* Back to Login */}

          <div className="mt-4 text-center">
            <Link to="/login" className="text-gray-600 hover:text-blue-600">
              ← Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtp;

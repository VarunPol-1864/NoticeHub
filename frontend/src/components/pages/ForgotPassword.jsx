import { Link } from "react-router-dom";
import api from "../api/api.jsx";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
const ForgotPassSchema = z.object({
  email: z.string().min(1, "Email is required").email("invalid Email format"),
});

const ForgotPassword = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm({
    resolver: zodResolver(ForgotPassSchema),
    defaultValues: {
      email: "",
    },
    mode: "onBlur",
  });
  const onSubmit = async (data) => {
    try {
      console.log(data);
      const res = await api.post("/auth/forgot-password", data);
      if (res.status === 200) {
        navigate("/verify-otp", { state: { email: data.email } });
      }
    } catch (err) {
      toast.error(
        err.response?.data?.message || "Unable to proceed,check your email!",
      );
    }
  };
  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);
  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl bg-white rounded-2xl shadow-xl overflow-hidden grid grid-cols-1 md:grid-cols-2">
        {/* Left Section */}
        <div className="hidden md:flex flex-col justify-center bg-blue-600 text-white p-12">
          <h1 className="text-4xl font-bold mb-4">Forgot Your Password?</h1>

          <p className="text-blue-100 leading-7">
            Don't worry! Enter your registered email address and we'll send you
            a One-Time Password (OTP) to securely reset your password.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Forgot Password
            </h2>

            <p className="text-gray-500 mt-2">
              Enter your registered email to receive an OTP.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email Address
              </label>

              <input
                type="email"
                id="email"
                placeholder="Enter your registered email"
                {...register("email")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Button */}
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition duration-300"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending" : "Send OTP"}
            </button>
          </form>

          {/* Back to Login */}
          <div className="mt-8 text-center">
            <Link
              to="/login"
              className="text-blue-600 font-medium hover:underline"
            >
              ← Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;

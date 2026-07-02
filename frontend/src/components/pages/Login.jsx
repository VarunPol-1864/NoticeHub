import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import api from "../api/api.jsx";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect } from "react";
import toast from "react-hot-toast";

const loginSchema = z.object({
  email: z.string().min(1, "email is required").email("Invalid email format"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
});
const Login = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
  });
  const onSubmit = async (data) => {
    try {
      const res = await api.post("/auth/login", data);
      if (res.status === 200) {
        localStorage.setItem("accessToken", res.data.accessToken);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        toast.success("Logged in Successful");
        // navigate("/app");
        if (res.data.user.role === "teacher") {
          navigate("/teacher");
        }

        if (res.data.user.role === "student") {
          navigate("/student");
        }

        if (res.data.user.role === "admin") {
          navigate("/admin");
        }
      }
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed To Login");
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
        <div className=" md:flex flex-col justify-center bg-blue-600 text-white p-12">
          <h1 className="text-4xl font-bold mb-4">Welcome Back!</h1>

          <p className="text-blue-100 leading-7">
            Login to access your personalized dashboard, manage notices, stay
            updated with important announcements, and never miss any academic
            events.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-8 md:p-10">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Login</h2>

            <p className="text-gray-500 mt-2">
              Enter your credentials to continue.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Email
              </label>

              <input
                type="email"
                id="email"
                autoComplete="email"
                placeholder="Enter your email"
                autoComplete="email"
                {...register("email")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label
                  htmlFor="password"
                  className="text-sm font-medium text-gray-700"
                >
                  Password
                </label>
              </div>

              <input
                type="password"
                id="password"
                autoComplete="password"
                placeholder="Enter your password"
                {...register("password")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 font-medium">
                  {errors.password.message}
                </p>
              )}
              <Link
                to="/forgot-password"
                className="text-sm text-blue-600 hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <div className="flex justify-center items-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-1/2 bg-green-600 text-white py-3 rounded-3xl font-semibold hover:bg-green-700 transition duration-300"
              >
                Login
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 border-t border-gray-300"></div>

            <span className="px-4 text-gray-500 text-sm">OR</span>

            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          {/* Register Link */}
          <p className="text-center text-lg text-gray-600 mt-6">
            Not Registered?
            <button
              className="w-1/3 p-2 m-2 border rounded-3xl border-blue-600 text-center text-lg text-blue-600 font-bold hover:bg-blue-600 hover:text-white transform: transistion duration-300"
              onClick={() => {
                navigate("/register");
              }}
              disabled={isSubmitting}
            >
              Register
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

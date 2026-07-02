import { useNavigate } from "react-router-dom";
import api from "../api/api.jsx";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect } from "react";
import toast from "react-hot-toast";
const registerSchema = z
  .object({
    username: z
      .string()
      .min(1, { message: "Username is required" })
      .min(3, { message: "Username must be at least 3 characters" }),

    email: z
      .string()
      .min(1, { message: "Email is required" })
      .email({ message: "Please enter a valid email address" }),

    password: z
      .string()
      .min(1, { message: "Password is required" })
      .min(8, { message: "Password must be at least 8 characters" }),

    confirmPassword: z.string(),
    role: z.string().min(1, "Role is required"),
    department: z.string().min(1, "departemnt is required."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

const Register = () => {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
      department: "",
    },
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    try {
      console.log(data);
      const res = await api.post("/auth/register", data);
      if (res.status === 201) {
        localStorage.setItem("accessToken", res.data.accessToken);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        toast.success("Registered Successfully");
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
      toast.error(err.response?.data?.message || "Registration Failed");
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
          <h1 className="text-4xl font-bold mb-4">Welcome to NoticeHub</h1>

          <p className="text-blue-100 leading-7">
            Stay connected with your college through one centralized notice
            platform. Register now to receive important announcements,
            workshops, placement updates, and academic notices instantly.
          </p>
        </div>

        {/* Right Section */}
        <div className="p-8 md:p-10">
          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-800">Create Account</h2>

            <p className="text-gray-500 mt-2">
              Register to access the NoticeHub.
            </p>
          </div>

          <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
            {/* Username */}
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Username
              </label>

              <input
                type="text"
                id="username"
                autoComplete="username"
                placeholder="Enter username"
                {...register("username")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              {errors.username && (
                <p className="text-red-500 text-xs mt-1 font-medium">
                  {errors.username.message}
                </p>
              )}
            </div>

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
                placeholder="Enter email"
                {...register("email")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Password
              </label>

              <input
                type="password"
                id="password"
                placeholder="Enter password"
                {...register("password")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 font-medium">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Confirm Password
              </label>

              <input
                type="password"
                id="confirmPassword"
                placeholder="Confirm password"
                {...register("confirmPassword")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs mt-1 font-medium">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/* Role */}
            <div>
              <label
                htmlFor="role"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Role
              </label>

              <select
                id="role"
                {...register("role")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                <option value="">Select Role</option>
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
              </select>
              {errors.role && (
                <p className="text-red-500 text-xs mt-1 font-medium">
                  {errors.role.message}
                </p>
              )}
            </div>

            {/* Department */}
            <div>
              <label
                htmlFor="department"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Department
              </label>

              <select
                id="department"
                {...register("department")}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                <option value="">Select Department</option>
                <option value="computer-engineering">
                  Computer Engineering
                </option>
                <option value="information-technology">
                  Information Technology
                </option>
                <option value="ai-ds">
                  Artificial Intelligence & Data Science
                </option>
                <option value="electronics-telecommunication">
                  Electronics & Telecommunication
                </option>
                <option value="mechanical-engineering">
                  Mechanical Engineering
                </option>
                <option value="civil-engineering">Civil Engineering</option>
                <option value="electrical-engineering">
                  Electrical Engineering
                </option>
              </select>
              {errors.department && (
                <p className="text-red-500 text-xs mt-1 font-medium">
                  {errors.department.message}
                </p>
              )}
            </div>

            {/* Button */}
            <div className="flex justify-center items-center">
              <button
                type="submit"
                className="w-1/2  bg-green-600 text-white py-3 rounded-3xl font-semibold hover:bg-green-700 transition duration-300"
                disabled={isSubmitting}
              >
                Create Account
              </button>
            </div>
          </form>

          <p className="text-center text-lg text-gray-600 mt-6">
            Already Registered?
            <button
              type="button"
              className="w-1/3 p-2 m-2 border rounded-3xl border-blue-600 text-center text-lg text-blue-600 font-bold hover:bg-blue-600 hover:text-white transform: transistion duration-300"
              onClick={() => {
                navigate("/login");
              }}
            >
              login
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;

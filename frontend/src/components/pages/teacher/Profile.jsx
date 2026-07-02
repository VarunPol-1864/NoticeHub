import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";
import toast from "react-hot-toast";

const Profile = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    try {
      setLoading(true);

      await api.post("/auth/logout");

      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");

      toast.success("Logged out successfully.");

      navigate("/login");
    } catch (err) {
      console.error(err);

      toast.error(err.response?.data?.message || "Logout failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}

      <div className="bg-linear-to-r from-blue-600 to-blue-700 rounded-2xl shadow-lg p-8 text-white">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <div className="w-28 h-28 rounded-full bg-white text-blue-700 flex items-center justify-center text-5xl font-bold">
            {user?.username?.charAt(0).toUpperCase()}
          </div>

          <div>
            <h1 className="text-3xl font-bold">{user?.username}</h1>

            <p className="text-blue-100 mt-2">{user?.email}</p>

            <span className="inline-block mt-4 px-4 py-1 rounded-full bg-white/20">
              {user?.role?.toUpperCase()}
            </span>
          </div>
        </div>
      </div>

      {/* Personal Information */}

      <div className="bg-white rounded-2xl shadow-md border p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Personal Information
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <p className="text-gray-500 text-sm">Username</p>

            <h3 className="text-lg font-semibold mt-1">{user?.username}</h3>
          </div>

          <div>
            <p className="text-gray-500 text-sm">Email</p>

            <h3 className="text-lg font-semibold mt-1">{user?.email}</h3>
          </div>
        </div>
      </div>

      {/* Account Information */}

      <div className="bg-white rounded-2xl shadow-md border p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">
          Account Information
        </h2>

        <div className="space-y-5">
          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Account Status</span>

            <span className="font-semibold text-green-600">Active</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Authentication</span>

            <span className="font-semibold">JWT Authentication</span>
          </div>

          <div className="flex justify-between border-b pb-3">
            <span className="text-gray-500">Access Level</span>

            <span className="font-semibold capitalize">{user?.role}</span>
          </div>

          <div className="flex justify-between">
            <span className="text-gray-500">Notice Department</span>

            <span className="font-semibold">{user?.department || "All"}</span>
          </div>
        </div>
      </div>

      {/* Quick Tips */}

      <div className="bg-blue-50 border border-blue-200 rounded-2xl p-6">
        <h2 className="text-xl font-bold text-blue-700 mb-3">Account Tips</h2>

        <ul className="list-disc ml-5 space-y-2 text-gray-700">
          <li>Keep your profile information up to date.</li>

          <li>Use a strong password for better security.</li>

          <li>Upload notices only for your assigned department.</li>

          <li>Logout after using a shared computer.</li>
        </ul>
      </div>

      {/* Logout */}

      <div className="flex justify-end">
        <button
          onClick={handleLogout}
          disabled={loading}
          className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-semibold transition duration-300 disabled:bg-gray-400"
        >
          {loading ? "Logging Out..." : "Logout"}
        </button>
      </div>
    </div>
  );
};

export default Profile;

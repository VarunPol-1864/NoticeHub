import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import api from "../../api/api";

import {
  FaHome,
  FaFileAlt,
  FaUser,
  FaSignOutAlt,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Sidebar = () => {
  const navigate = useNavigate();

  const [isOpen, setIsOpen] = useState(false);

  const logout = async () => {
    try {
      await api.post("/auth/logout");

      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");

      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  const closeSidebar = () => setIsOpen(false);

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all duration-200 ${
      isActive
        ? "bg-blue-600 text-white shadow-md"
        : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
    }`;

  return (
    <>
      {/* ================= Mobile Header ================= */}
      <div className="lg:hidden fixed top-20 left-1 z-50">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-white shadow-lg rounded-xl p-3 hover:bg-gray-100 transition"
        >
          <FaBars className="text-xl text-blue-600" />
        </button>
      </div>

      {/* ================= Overlay ================= */}
      {isOpen && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
        />
      )}

      {/* ================= Sidebar ================= */}
      <aside
        className={`
          fixed lg:static
          top-0 left-0
          h-screen lg:h-auto
          w-72
          bg-white
          shadow-2xl
          border-r
          z-50
          flex
          flex-col
          transition-transform
          duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b">
          <h2 className="text-2xl font-bold text-blue-600">Student Panel</h2>

          <button
            onClick={closeSidebar}
            className="lg:hidden text-2xl text-gray-600 hover:text-red-600"
          >
            <FaTimes />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2">
          <NavLink
            to="/student"
            end
            className={linkClass}
            onClick={closeSidebar}
          >
            <FaHome />
            Dashboard
          </NavLink>

          <NavLink
            to="/student/view-notice"
            className={linkClass}
            onClick={closeSidebar}
          >
            <FaFileAlt />
            View Notices
          </NavLink>

          <NavLink
            to="/student/profile"
            className={linkClass}
            onClick={closeSidebar}
          >
            <FaUser />
            Profile
          </NavLink>
        </nav>

        {/* Logout */}
        <div className="p-4 border-t">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-3 bg-red-600 hover:bg-red-700 text-white rounded-xl px-5 py-3 font-semibold transition"
          >
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

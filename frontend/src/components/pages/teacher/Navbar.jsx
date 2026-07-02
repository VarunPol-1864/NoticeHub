import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/api";

const Navbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const [isOpen, setIsOpen] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = async () => {
    try {
      await api.post("/auth/logout");

      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");

      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav className="bg-white shadow-xl h-16 px-6 flex items-center justify-between">
      {/* Left */}
      <div>
        <h1 className="text-2xl font-bold text-blue-600">NoticeHub Teacher</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-6">
        {/* Notification */}

        {/* Profile */}
        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex items-center gap-3 hover:bg-gray-100 rounded-lg px-3 py-2 transition"
          >
            <div className="h-11 w-11 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-lg uppercase">
              {user?.username?.charAt(0)}
            </div>

            <div className="hidden md:block text-left">
              <h2 className="font-semibold text-gray-800">{user?.username}</h2>

              <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
            </div>

            <span className="text-gray-500">▼</span>
          </button>

          {/* Dropdown */}
          {isOpen && (
            <div className="absolute right-0 mt-3 w-56 rounded-xl shadow-2xl bg-blue-300 border-0 overflow-hidden  z-50">
              <div className="px-5 py-4 border-b">
                <h3 className="font-semibold">{user?.username}</h3>

                <p className="text-sm text-gray-700 font-semibold">
                  {user?.email}
                </p>
              </div>

              <button
                onClick={() => {
                  navigate("/teacher/profile");
                  setIsOpen(false);
                }}
                className="w-full text-left px-5 py-3 hover:bg-blue-100"
              >
                👤 My Profile
              </button>

              <button
                onClick={handleLogout}
                className="w-full text-left px-5 py-3 text-red-600 hover:bg-red-50"
              >
                🚪 Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

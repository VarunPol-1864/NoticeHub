import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const [isOpen, setIsOpen] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const menuItems = [
    {
      name: "Dashboard",
      path: "/teacher",
      icon: "🏠",
    },
    {
      name: "Create Notice",
      path: "/teacher/create-notice",
      icon: "➕",
    },
    {
      name: "My Notices",
      path: "/teacher/my-notices",
      icon: "📄",
    },
    {
      name: "Profile",
      path: "/teacher/profile",
      icon: "👤",
    },
  ];

  return (
    <>
      {/* Hamburger Button (Only when sidebar is closed) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden fixed top-17 left-1 z-50 bg-black text-white p-3 rounded-lg shadow-lg hover:bg-gray-500 transition"
        >
          ☰
        </button>
      )}

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:relative
          top-16 md:top-0
          left-0
          w-72
          h-[calc(100vh-4rem)] md:h-full
          bg-white
          mt-2
          border border-black
          shadow-xl
          z-40
          transition-transform
          duration-300
          ${isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* Header */}
        <div className="border-b px-6 py-5 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-blue-600">Teacher Panel</h2>

            <p className="text-sm text-gray-500">Manage your notices</p>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden text-3xl text-gray-600 hover:text-red-600 transition"
          >
            ✕
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-6 px-4 space-y-2">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === "/teacher"}
              onClick={() => {
                if (window.innerWidth < 768) {
                  setIsOpen(false);
                }
              }}
              className={({ isActive }) =>
                `flex items-center gap-4 px-5 py-3 rounded-xl font-medium transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                }`
              }
            >
              <span className="text-xl">{item.icon}</span>

              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="absolute bottom-6 left-0 w-full px-6">
          <div className="rounded-xl bg-blue-50 p-4 text-center">
            <p className="font-semibold text-blue-700">NoticeHub</p>

            <p className="text-sm text-gray-500 mt-1">Teacher Dashboard</p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

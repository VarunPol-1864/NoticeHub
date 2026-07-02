import Navbar from "../pages/student/Navbar.jsx";
import Sidebar from "../pages/student/Sidebar.jsx";
import { Outlet } from "react-router-dom";

const StudentLayout = () => {
  return (
    <div className="h-screen flex flex-col">
      {/* Navbar */}
      <Navbar />

      {/* Sidebar + Content */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <main className="flex-1 overflow-y-auto bg-slate-100 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default StudentLayout;

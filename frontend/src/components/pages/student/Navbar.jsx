import { HiOutlineUserCircle } from "react-icons/hi";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <header className="h-16 my-2 mx-1 rounded-xl shadow-black shadow-md bg-white flex items-center justify-between px-6">
      <div>
        <h1 className="text-2xl font-bold text-blue-600">NoticeHub Student</h1>
      </div>

      <div className="flex items-center gap-6">
        <button
          onClick={() => navigate("/student/profile")}
          className="flex items-center gap-2"
        >
          <HiOutlineUserCircle className="text-4xl text-blue-600" />

          <div className="text-left hidden md:block">
            <p className="font-semibold">{user?.username}</p>
            <p className="text-sm text-gray-500">{user?.department}</p>
          </div>
        </button>
      </div>
    </header>
  );
};

export default Navbar;

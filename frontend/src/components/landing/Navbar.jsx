import { useNavigate } from "react-router-dom";

const Navbar = () => {
  //   const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <>
      <nav className="w-full bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 p-4">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="text-5xl font-semibold text-blue-600 cursor-pointer text-center">
              NoticeHub
            </div>

            {/* Desktop Buttons */}
            <div className="flex items-center  gap-4">
              <button
                className="px-5 py-2 rounded-md border border-blue-600 text-blue-600 hover:bg-blue-50 transition"
                onClick={() => {
                  navigate("/login");
                }}
              >
                Login
              </button>

              <button
                className="px-5 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
                onClick={() => {
                  navigate("/register");
                }}
              >
                Register
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;

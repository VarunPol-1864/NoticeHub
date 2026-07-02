import { createBrowserRouter, RouterProvider } from "react-router-dom";
import LandingPage from "./components/pages/LandingPage.jsx";
import Register from "./components/pages/Register.jsx";
import Login from "./components/pages/Login.jsx";
import { Toaster } from "react-hot-toast";
import ForgotPassword from "./components/pages/ForgotPassword.jsx";
import VerifyOtp from "./components/pages/VerifyOtp.jsx";
import TeacherLayout from "../src/components/layouts/TeacherLayout.jsx";
import Dashboard from "./components/pages/teacher/Dashboard.jsx";
import MyNotices from "./components/pages/teacher/MyNotices.jsx";
import Profile from "./components/pages/teacher/Profile.jsx";
import CreateNotice from "./components/pages/teacher/CreateNotice.jsx";
import ViewNotices from "./components/pages/student/ViewNotices.jsx";
import StudentLayout from "../src/components/layouts/StudentLayout.jsx";
import StudentProfile from "../src/components/pages/student/StudentProfile.jsx";
import StudentDashboard from "../src/components/pages/student/StudentDashboard.jsx";
const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <LandingPage />,
    },
    {
      path: "/register",
      element: <Register />,
    },
    {
      path: "/login",
      element: <Login />,
    },

    {
      path: "/forgot-password",
      element: <ForgotPassword />,
    },
    {
      path: "/verify-otp",
      element: <VerifyOtp />,
    },
    {
      path: "/teacher",
      element: <TeacherLayout />,
      children: [
        {
          index: true,
          element: <Dashboard />,
        },
        {
          path: "create-notice",
          element: <CreateNotice />,
        },
        {
          path: "my-notices",
          element: <MyNotices />,
        },
        {
          path: "profile",
          element: <Profile />,
        },
      ],
    },
    {
      path: "/student",
      element: <StudentLayout />,
      children: [
        {
          index: true,
          element: <StudentDashboard />,
        },
        {
          path: "view-notice",
          element: <ViewNotices />,
        },
        {
          path: "profile",
          element: <StudentProfile />,
        },
      ],
    },
  ]);
  return (
    <>
      <Toaster position="top-right" />
      <RouterProvider router={router} reverseOrder={false} />
    </>
  );
};

export default App;

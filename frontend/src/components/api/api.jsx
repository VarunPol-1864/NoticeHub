import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

// ======================================
// Request Interceptor
// Adds Access Token to every request
// ======================================

api.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem("accessToken");

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error),
);

// ======================================
// Response Interceptor
// Refreshes Access Token Automatically
// ======================================

// api.interceptors.response.use(
//   (response) => response,

//   async (error) => {
//     const originalRequest = error.config;

//     // If no response (network/server down), just reject
//     if (!error.response) {
//       return Promise.reject(error);
//     }

//     const excludedRoutes = [
//       "/auth/login",
//       "/auth/register",
//       "/auth/refresh-token",
//       "/auth/forgot-password",
//       "/auth/verify-otp",
//       "/auth/resend-otp",
//     ];

//     const shouldRefresh =
//       originalRequest &&
//       error.response.status === 401 &&
//       !originalRequest._retry &&
//       !excludedRoutes.includes(originalRequest.url);

//     if (!shouldRefresh) {
//       return Promise.reject(error);
//     }

//     originalRequest._retry = true;

//     try {
//       // Request a new Access Token using Refresh Token Cookie
//       const response = await axios.post(
//         "http://localhost:3000/auth/refresh-token",
//         {},
//         {
//           withCredentials: true,
//         },
//       );

//       const newAccessToken = response.data.accessToken;

//       // Store new Access Token
//       localStorage.setItem("accessToken", newAccessToken);

//       // Update Authorization Header
//       originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

//       // Retry original request
//       return api(originalRequest);
//     } catch (refreshError) {
//       localStorage.removeItem("accessToken");
//       localStorage.removeItem("user");

//       window.location.replace("/login");

//       return Promise.reject(refreshError);
//     }
//   },
// );
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (!error.response) {
      // console.log("❌ Network Error:", error.message);
      return Promise.reject(error);
    }

    // console.log("====================================");
    // console.log("❌ API Request Failed");
    // console.log("URL:", originalRequest?.url);
    // console.log("Status:", error.response.status);
    // console.log("Response:", error.response.data);
    // console.log("====================================");

    const excludedRoutes = [
      "/auth/login",
      "/auth/register",
      "/auth/refresh-token",
      "/auth/forgot-password",
      "/auth/verify-otp",
      "/auth/resend-otp",
    ];

    const shouldRefresh =
      originalRequest &&
      error.response.status === 401 &&
      !originalRequest._retry &&
      !excludedRoutes.includes(originalRequest.url);

    if (!shouldRefresh) {
      console.log("⛔ Refresh NOT attempted");
      return Promise.reject(error);
    }

    originalRequest._retry = true;

    // console.log("🔄 Access Token expired.");
    // console.log("Trying Refresh Token...");

    try {
      const response = await axios.post(
        "http://localhost:3000/auth/refresh-token",
        {},
        {
          withCredentials: true,
        },
      );

      // console.log("✅ Refresh Successful");
      // console.log("New Access Token:", response.data.accessToken);

      const newAccessToken = response.data.accessToken;

      localStorage.setItem("accessToken", newAccessToken);

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

      // console.log("🔁 Retrying original request...");

      return api(originalRequest);
    } catch (refreshError) {
      // console.log("====================================");
      // console.log("❌ REFRESH FAILED");
      // console.log("Status:", refreshError.response?.status);
      // console.log("Response:", refreshError.response?.data);
      // console.log("====================================");

      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");

      window.location.replace("/login");

      return Promise.reject(refreshError);
    }
  },
);

export default api;

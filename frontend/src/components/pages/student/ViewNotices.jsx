import { useEffect, useState } from "react";
import api from "../../api/api";
import toast from "react-hot-toast";

const ViewNotices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchNotices = async () => {
      try {
        const res = await api.get("/student/view-notices");
        setNotices(res.data.notices);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to fetch notices.");
      } finally {
        setLoading(false);
      }
    };

    fetchNotices();
  }, []);

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });

  if (loading) {
    return (
      <div className="flex justify-center mt-16">
        <div className="h-12 w-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
      </div>
    );
  }

  return (
    // <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
    //   {notices.map((notice) => (
    //     <div
    //       key={notice._id}
    //       className="bg-white rounded-2xl shadow p-6 flex flex-col"
    //     >
    //       <h2 className="text-xl font-bold">{notice.title}</h2>

    //       <p className="text-gray-600 mt-3 line-clamp-4">
    //         {notice.description}
    //       </p>

    //       <span className="mt-4 inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full w-fit">
    //         {notice.department}
    //       </span>

    //       <p className="text-sm text-gray-500 mt-4">
    //         {formatDate(notice.createdAt)}
    //       </p>

    //       <a
    //         href={notice.pdfUrl}
    //         target="_blank"
    //         rel="noreferrer"
    //         className="mt-6 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg text-center font-semibold"
    //       >
    //         View PDF
    //       </a>
    //     </div>
    //   ))}
    // </div>
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
      {notices.map((notice) => (
        <div
          key={notice._id}
          className="group flex flex-col bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden h-full"
        >
          {/* Card Body */}
          <div className="flex flex-col flex-1 p-6">
            {/* Department Badge */}
            <div className="flex  items-start ">
              <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
                {notice.department}
              </span>
            </div>

            {/* Title */}
            <h2 className="mt-5 text-xl font-bold text-gray-800 leading-snug wrap-break-word line-clamp-2">
              {notice.title}
            </h2>

            {/* Description */}
            <p className="mt-1 text-sm text-gray-600 leading-6 wrap-break-word line-clamp-5 flex-1">
              {notice.description}
            </p>

            {/* Footer */}
            <div className="mt-6 border-t pt-4">
              <div className="flex items-center justify-between text-sm text-gray-500 mb-5">
                <span>📅 Published</span>

                <span className="font-medium text-gray-700">
                  {formatDate(notice.createdAt)}
                </span>
              </div>

              {/* View PDF Button */}
              <a
                href={notice.pdfUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-center gap-2 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition duration-300 hover:bg-blue-700 active:scale-95"
              >
                📄 View PDF
              </a>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ViewNotices;

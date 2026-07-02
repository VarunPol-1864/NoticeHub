import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import toast from "react-hot-toast";
import api from "../../api/api";

// ==========================================
// Zod Edit Validation Schema
// ==========================================
const editNoticeSchema = z.object({
  title: z
    .string()
    .min(3, "Title must be at least 3 characters")
    .max(100, "Maximum 100 characters"),
  description: z
    .string()
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Maximum 1000 characters"),
  department: z.string().min(1, "Select Department"),
  pdf: z.any().optional(),
});

const MyNotices = () => {
  // ============================
  // States
  // ============================
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteLoading, setDeleteLoading] = useState(null);

  // Modal Control States
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [activeNoticeId, setActiveNoticeId] = useState(null);
  const [currentPdfUrl, setCurrentPdfUrl] = useState("");

  // ============================
  // React Hook Form Custom Initialization
  // ============================
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(editNoticeSchema),
  });

  // ============================
  // Delete Flow Handlers
  // ============================
  const openDeleteModal = (noticeId) => {
    setActiveNoticeId(noticeId);
    setIsDeleteModalOpen(true);
  };

  const closeDeleteModal = () => {
    setIsDeleteModalOpen(false);
    setActiveNoticeId(null);
  };

  const handleConfirmDelete = async () => {
    if (!activeNoticeId) return;
    try {
      setDeleteLoading(activeNoticeId);
      const res = await api.delete(`/teacher/delete-notice/${activeNoticeId}`);
      toast.success(res.data.message);
      setNotices((prev) =>
        prev.filter((notice) => notice._id !== activeNoticeId),
      );
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to delete notice.");
    } finally {
      setDeleteLoading(null);
      closeDeleteModal();
    }
  };

  // ============================
  // Edit Flow Handlers
  // ============================
  const openEditModal = (notice) => {
    setActiveNoticeId(notice._id);
    setCurrentPdfUrl(notice.pdfUrl);

    // Dynamically inject existing card variables to form fields
    reset({
      title: notice.title,
      description: notice.description,
      department: notice.department,
    });
    setIsEditModalOpen(true);
  };

  const closeEditModal = () => {
    setIsEditModalOpen(false);
    setActiveNoticeId(null);
    setCurrentPdfUrl("");
    reset(); // clear fields
  };

  const onEditSubmit = async (data) => {
    try {
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("department", data.department);

      if (data.pdf && data.pdf.length > 0) {
        formData.append("pdf", data.pdf[0]);
      }

      const res = await api.put(
        `/teacher/update-notice/${activeNoticeId}`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        },
      );

      toast.success(res.data.message || "Notice updated successfully!");

      // Extract the notice object from the backend response, handling both key variations safely
      const backendNoticeUpdate =
        res.data.updatedNotice || res.data.notice || {};

      // Instantly mutate the state array so the card reflects changes without a refresh
      setNotices((prev) =>
        prev.map((item) =>
          item._id === activeNoticeId
            ? {
                ...item,
                title: data.title, // Use the fresh form text fields instantly
                description: data.description, // Use the fresh form text fields instantly
                department: data.department, // Use the fresh form text fields instantly
                pdfUrl: backendNoticeUpdate.pdfUrl || item.pdfUrl, // Update the cloud file link if changed
                ...backendNoticeUpdate, // Merge any remaining backend model properties safely
              }
            : item,
        ),
      );

      closeEditModal();
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to update notice.");
    }
  };

  // ============================
  // Load Notices
  // ============================
  useEffect(() => {
    const fetchMyNotices = async () => {
      try {
        setLoading(true);
        const res = await api.get("/teacher/my-notices");
        setNotices(res.data.notices);
      } catch (err) {
        toast.error(err.response?.data?.message || "Failed to fetch notices.");
      } finally {
        setLoading(false);
      }
    };
    fetchMyNotices();
  }, []);

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return (
    <div className="max-w-7xl mx-auto relative">
      {/* Header */}
      <div className="bg-white rounded-2xl shadow p-8 mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Notices</h1>
        <p className="text-gray-500 mt-2">
          Manage all the notices you have published.
        </p>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="bg-white rounded-2xl shadow p-16 flex justify-center">
          <div className="h-12 w-12 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"></div>
        </div>
      )}

      {/* Empty State */}
      {!loading && notices.length === 0 && (
        <div className="bg-white rounded-2xl shadow p-16 text-center">
          <div className="text-6xl mb-4">📄</div>
          <h2 className="text-2xl font-bold text-gray-700">
            No Notices Published
          </h2>
          <p className="text-gray-500 mt-2">
            You haven't created any notice yet.
          </p>
          <Link
            to="/teacher/create-notice"
            className="inline-block mt-8 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition"
          >
            Create Notice
          </Link>
        </div>
      )}

      {/* Notices Grid */}
      {!loading && notices.length > 0 && (
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6">
          {notices.map((notice) => (
            <div
              key={notice._id}
              className="flex flex-col rounded-2xl bg-white shadow hover:shadow-xl duration-300 overflow-hidden h-full hover:-translate-y-1 transition-all"
            >
              <div className="flex flex-col flex-1 p-6">
                <h2 className="text-xl font-bold text-gray-800 line-clamp-2 wrap-break-word">
                  {notice.title}
                </h2>
                <p className="mt-3 text-gray-600 text-sm leading-6 line-clamp-5 flex-1 wrap-break-word">
                  {notice.description}
                </p>
                <div className="mt-5">
                  <span className="inline-block rounded-full bg-blue-100 px-3 py-1 text-sm font-semibold text-blue-700">
                    {notice.department}
                  </span>
                </div>
                <p className="mt-4 text-sm text-gray-500">
                  Published:{" "}
                  <span className="ml-2 font-medium">
                    {formatDate(notice.createdAt)}
                  </span>
                </p>

                {/* Actions Grid */}
                <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <a
                    href={notice.pdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg bg-green-600 py-2 text-center font-semibold text-white transition hover:bg-green-700"
                  >
                    View
                  </a>

                  {/* Refactored Button to trigger Edit Popup Modal */}
                  <button
                    type="button"
                    onClick={() => openEditModal(notice)}
                    className="rounded-lg bg-yellow-500 py-2 text-center font-semibold text-white transition hover:bg-yellow-600"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => openDeleteModal(notice._id)}
                    className="rounded-lg bg-red-600 py-2 font-semibold text-white transition hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ========================================== */}
      {/* 1. CONFIRM DELETE OVERLAY MODAL             */}
      {/* ========================================== */}
      {isDeleteModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl p-6 transform scale-100 transition-all">
            <div className="flex items-center gap-3 text-red-600 mb-4">
              <div className="bg-red-100 p-2 rounded-full text-xl">⚠️</div>
              <h3 className="text-xl font-bold text-gray-800">
                Confirm Deletion
              </h3>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Are you sure you want to delete this notice? This action cannot be
              undone.
            </p>
            <div className="flex justify-end gap-3 mt-6">
              <button
                type="button"
                onClick={closeDeleteModal}
                className="border border-gray-300 text-gray-700 px-5 py-2.5 rounded-xl font-semibold hover:bg-gray-50 transition"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                disabled={deleteLoading !== null}
                className="bg-red-600 hover:bg-red-700 text-white px-6 py-2.5 rounded-xl font-semibold transition disabled:bg-red-400"
              >
                {deleteLoading !== null ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================== */}
      {/* 2. POPUP INTERACTIVE EDIT NOTICE MODAL     */}
      {/* ========================================== */}
      {isEditModalOpen && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-2xl w-full shadow-2xl p-8 my-auto max-h-[90vh] overflow-y-auto transform transition-all">
            <div className="flex justify-between items-center border-b pb-4 mb-6">
              <h3 className="text-2xl font-bold text-gray-800">
                Edit Notice Details
              </h3>
              <button
                type="button"
                onClick={closeEditModal}
                className="text-gray-400 hover:text-gray-600 text-2xl font-semibold"
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSubmit(onEditSubmit)} className="space-y-5">
              {/* Notice Title */}
              <div>
                <label
                  htmlFor="title"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Notice Title
                </label>
                <input
                  type="text"
                  id="title"
                  {...register("title")}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300 transition"
                />
                {errors.title && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              {/* Description */}
              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Description
                </label>
                <textarea
                  rows={4}
                  id="description"
                  {...register("description")}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 resize-none outline-none focus:ring-2 focus:ring-blue-300 transition"
                />
                {errors.description && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>

              {/* Department Dropdown */}
              <div>
                <label
                  htmlFor="department"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Department
                </label>
                <select
                  id="department"
                  {...register("department")}
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300 transition bg-white"
                >
                  <option value="">Select Department</option>
                  <option value="Computer Engineering">
                    Computer Engineering
                  </option>
                  <option value="Information Technology">
                    Information Technology
                  </option>
                  <option value="Artificial Intelligence & Data Science">
                    Artificial Intelligence & Data Science
                  </option>
                  <option value="Electronics & Telecommunication">
                    Electronics & Telecommunication
                  </option>
                  <option value="Mechanical Engineering">
                    Mechanical Engineering
                  </option>
                  <option value="Civil Engineering">Civil Engineering</option>
                  <option value="Electrical Engineering">
                    Electrical Engineering
                  </option>
                </select>
                {errors.department && (
                  <p className="text-red-500 text-xs mt-1">
                    {errors.department.message}
                  </p>
                )}
              </div>

              {/* Current Document Preview link */}
              <div>
                <div className="block text-sm font-semibold text-gray-700 mb-2">
                  Current Attachment
                </div>
                <div className="flex items-center justify-between border border-dashed rounded-xl px-4 py-3 bg-gray-50">
                  <span className="text-sm text-gray-500 truncate max-w-xs">
                    Attached Notice PDF Document
                  </span>
                  <a
                    href={currentPdfUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm bg-green-600 hover:bg-green-700 text-white px-4 py-1.5 rounded-lg font-medium transition"
                  >
                    View Current File
                  </a>
                </div>
              </div>

              {/* Upload Optional Replacement PDF */}
              <div>
                <label
                  htmlFor="pdf"
                  className="block text-sm font-semibold text-gray-700 mb-2"
                >
                  Replace Document File (Optional)
                </label>
                <input
                  type="file"
                  accept=".pdf"
                  id="pdf"
                  {...register("pdf")}
                  className="w-full border border-gray-300 rounded-xl p-2 file:bg-blue-50 file:text-blue-700 file:border-0 file:px-4 file:py-1.5 file:rounded-lg file:font-semibold file:cursor-pointer hover:file:bg-blue-100 transition"
                />
              </div>

              {/* Footer Form Action Buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t mt-6">
                <button
                  type="button"
                  onClick={closeEditModal}
                  className="border border-gray-300 px-6 py-2.5 rounded-xl font-semibold hover:bg-gray-50 text-gray-700 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl font-semibold transition disabled:bg-blue-400 flex items-center justify-center"
                >
                  {isSubmitting ? "Saving Changes..." : "Save Changes"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyNotices;

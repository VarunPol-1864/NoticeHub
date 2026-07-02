import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useEffect } from "react";
import toast from "react-hot-toast";
import api from "../../api/api";

const noticeSchema = z.object({
  title: z
    .string()
    .min(1, "Title is required")
    .min(3, "Title must be at least 3 characters")
    .max(100, "Title cannot exceed 100 characters"),

  description: z
    .string()
    .min(1, "Description is required")
    .min(10, "Description must be at least 10 characters")
    .max(1000, "Description cannot exceed 1000 characters"),

  department: z.string().min(1, "Please select a department"),
  pdf: z
    .any()
    .refine((files) => files?.length === 1, "Please upload a PDF file")
    .refine(
      (files) => files?.[0]?.type === "application/pdf",
      "Only PDF files are allowed",
    ),
});

const CreateNotice = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isSubmitSuccessful },
    reset,
  } = useForm({
    resolver: zodResolver(noticeSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data) => {
    try {
      const formData = new FormData();

      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("department", data.department);
      formData.append("pdf", data.pdf[0]);

      const res = await api.post("/teacher/create-notice", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      if (res.status === 201) {
        toast.success("Notice Created Successfully");
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Failed to create notice.");
    }
  };

  useEffect(() => {
    if (isSubmitSuccessful) {
      reset();
    }
  }, [isSubmitSuccessful, reset]);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}

      <div className="bg-white rounded-2xl shadow p-8 mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Create New Notice</h1>

        <p className="text-gray-500 mt-2">
          Fill in the details below to publish a new notice for students.
        </p>
      </div>

      {/* Form */}

      <div className="bg-white rounded-2xl shadow p-8">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-7"
          encType="multipart/form-data"
        >
          {/* Title */}

          <div>
            <label htmlFor="title" className="block text-sm font-semibold mb-2">
              Notice Title
            </label>

            <input
              type="text"
              id="title"
              placeholder="Enter notice title"
              {...register("title")}
              className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300"
            />

            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Description */}

          <div>
            <label
              htmlFor="description"
              className="block text-sm font-semibold mb-2"
            >
              Description
            </label>

            <textarea
              id="description"
              rows={6}
              placeholder="Write notice description..."
              {...register("description")}
              className="w-full border rounded-lg px-4 py-3 outline-none resize-none focus:ring-2 focus:ring-blue-300"
            />

            {errors.description && (
              <p className="text-red-500 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Department & Priority */}

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="department"
                className="block text-sm font-semibold mb-2"
              >
                Department
              </label>

              <select
                id="department"
                {...register("department")}
                className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-300"
              >
                <option value="">Select Department</option>
                <option value="computer-engineering">
                  Computer Engineering
                </option>
                <option value="information-technology">
                  Information Technology
                </option>
                <option value="ai-ds">
                  Artificial Intelligence & Data Science
                </option>
                <option value="electronics-telecommunication">
                  Electronics & Telecommunication
                </option>
                <option value="mechanical-engineering">
                  Mechanical Engineering
                </option>
                <option value="civil-engineering">Civil Engineering</option>
                <option value="electrical-engineering">
                  Electrical Engineering
                </option>
              </select>

              {errors.department && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.department.message}
                </p>
              )}
            </div>
          </div>

          {/* PDF Upload */}

          <div>
            <label htmlFor="pdf" className="block text-sm font-semibold mb-2">
              Upload Notice PDF
            </label>

            <input
              type="file"
              id="pdf"
              accept=".pdf"
              {...register("pdf")}
              className="w-full border rounded-lg p-3 file:bg-blue-600 file:text-white file:border-0 file:px-5 file:py-2 file:rounded-lg file:cursor-pointer"
            />

            {errors.pdf && (
              <p className="text-red-500 text-sm mt-1">{errors.pdf.message}</p>
            )}
          </div>

          {/* Buttons */}

          <div className="flex justify-end gap-4 pt-5">
            <button
              type="reset"
              onClick={() => reset()}
              className="px-8 py-3 rounded-lg border font-semibold hover:bg-gray-100"
            >
              Reset
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition"
            >
              {isSubmitting ? "Publishing..." : "Publish Notice"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateNotice;

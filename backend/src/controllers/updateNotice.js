import noticeModel from "../models/noticeSchema.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

const updateNotice = async (req, res) => {
  try {
    const { noticeId } = req.params;

    const { title, description, department } = req.body;

    // Find Notice
    const notice = await noticeModel.findById(noticeId);

    if (!notice) {
      return res.status(404).json({
        message: "Notice not found.",
      });
    }

    // Check Ownership
    if (notice.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        message: "You are not authorized to update this notice.",
      });
    }

    // Update Text Fields
    if (title) notice.title = title;

    if (description) notice.description = description;

    if (department) notice.department = department;

    // If New PDF Uploaded
    if (req.file) {
      // Delete Old PDF from Cloudinary
      await cloudinary.uploader.destroy(notice.pdfPublicId, {
        resource_type: "image",
      });

      // Upload New PDF
      const uploadedFile = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: "image",
            folder: "NoticeHub",
            use_filename: true,
            unique_filename: true,
            format: "pdf",
          },
          (error, result) => {
            if (error) return reject(error);

            resolve(result);
          },
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

      // Update PDF Details
      notice.pdfUrl = uploadedFile.secure_url;
      notice.pdfPublicId = uploadedFile.public_id;
    }

    await notice.save();

    return res.status(200).json({
      message: "Notice updated successfully.",
      notice,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Failed to update notice.",
    });
  }
};

export default updateNotice;

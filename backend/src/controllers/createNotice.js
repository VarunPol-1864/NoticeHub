import noticeModel from "../models/noticeSchema.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

const createNotice = async (req, res) => {
  try {
    const { title, description, department } = req.body;

    if (!title || !description || !department) {
      return res.status(400).json({
        message: "All fields are required.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        message: "PDF is required.",
      });
    }

    const uploadToCloudinary = () =>
      new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          {
            resource_type: "auto",
            folder: "NoticeHub",

            filename_override: req.file.originalname,
            use_filename: true,
            unique_filename: true,
          },
          (error, result) => {
            if (error) reject(error);
            else resolve(result);
          },
        );

        streamifier.createReadStream(req.file.buffer).pipe(stream);
      });

    const uploadedFile = await uploadToCloudinary();

    const notice = await noticeModel.create({
      title,
      description,
      department,

      pdfUrl: uploadedFile.secure_url,
      pdfPublicId: uploadedFile.public_id,

      createdBy: req.user.id,
    });

    return res.status(201).json({
      message: "Notice Created Successfully.",
      notice,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Failed to create notice.",
    });
  }
};

export default createNotice;

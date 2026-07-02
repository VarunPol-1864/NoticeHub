import noticeModel from "../models/noticeSchema.js";
import cloudinary from "../config/cloudinary.js";

const deleteNotice = async (req, res) => {
  try {
    const { noticeId } = req.params;

    const notice = await noticeModel.findById(noticeId);

    if (!notice) {
      return res.status(404).json({
        message: "Notice not found.",
      });
    }

    if (notice.createdBy.toString() !== req.user.id) {
      return res.status(403).json({
        message: "Unauthorized.",
      });
    }

    await cloudinary.uploader.destroy(notice.pdfPublicId, {
      resource_type: "image",
    });

    await notice.deleteOne();

    return res.status(200).json({
      message: "Notice deleted successfully.",
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Failed to delete notice.",
    });
  }
};

export default deleteNotice;

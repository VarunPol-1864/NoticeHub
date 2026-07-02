import noticeModel from "../models/noticeSchema.js";

const getMyNotices = async (req, res) => {
  try {
    const notices = await noticeModel
      .find({
        createdBy: req.user.id,
      })
      .sort({
        createdAt: -1,
      });

    return res.status(200).json({
      message: "My Notices Fetched Successfully.",
      notices,
    });
  } catch (err) {
    return res.status(500).json({
      message: "Failed to fetch notices.",
    });
  }
};

export default getMyNotices;

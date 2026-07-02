import noticeModel from "../models/noticeSchema.js";
import userModel from "../models/userModel.js";

const viewNotices = async (req, res) => {
  try {
    // Logged in student id from verifyToken middleware
    const studentId = req.user.id;

    // Find student
    const student = await userModel.findById(studentId);

    if (!student) {
      return res.status(404).json({
        message: "Student not found.",
      });
    }

    // Fetch notices of student's department
    const notices = await noticeModel
      .find({ department: student.department })
      .sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Notices fetched successfully.",
      notices,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Something went wrong.",
    });
  }
};

export default viewNotices;

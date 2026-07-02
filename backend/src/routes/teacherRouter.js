import express from "express";
import { Router } from "express";
import noticeSchema from "../models/noticeSchema.js";

import createNotice from "../controllers/createNotice.js";
import upload from "../middleware/upload.js";
import verifyToken from "../middleware/verifyToken.js";
import getMyNotices from "../controllers/getMyNotices.js";
import deleteNotice from "../controllers/deleteNotice.js";
import updateNotice from "../controllers/updateNotice.js";

const teacherRouter = Router();

teacherRouter.post(
  "/create-notice",
  verifyToken,
  upload.single("pdf"),
  createNotice,
);

teacherRouter.get("/my-notices", verifyToken, getMyNotices);

teacherRouter.delete("/delete-notice/:noticeId", verifyToken, deleteNotice);

teacherRouter.put(
  "/update-notice/:noticeId",
  verifyToken,
  upload.single("pdf"),
  updateNotice,
);

export default teacherRouter;

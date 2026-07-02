import express from "express";
import { Router } from "express";
import viewNotices from "../controllers/viewNotices.js";
import verifyToken from "../middleware/verifyToken.js";
const studentRouter = Router();

studentRouter.get("/view-notices", verifyToken, viewNotices);

export default studentRouter;

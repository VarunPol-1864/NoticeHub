import express from "express";
import authRouter from "./routes/authRouter.js";
import teacherRouter from "./routes/teacherRouter.js";
import cookieParser from "cookie-parser";
import studentRouter from "./routes/studentRouter.js";
import cors from "cors";
const app = express();
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  }),
);
app.use(cookieParser());
app.use(express.json());

app.use("/auth", authRouter);
app.use("/teacher", teacherRouter);
app.use("/student", studentRouter);
export default app;

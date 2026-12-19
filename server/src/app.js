import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

export const app = express();
//Allow client requests
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5174",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use("/uploads", express.static(path.join(process.cwd(),"uploads")));
app.use(cookieParser());

//routes
app.use("/api/recruiter", recruiterRouter);
app.use("/api/jobs", jobRouter);
app.use("/api/applications", applicationRouter);
app.use("/api/cv", CVRouter);
app.use("/api/notifications", notificationRouter);
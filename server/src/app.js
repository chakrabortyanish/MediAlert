import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import path from "path";

// import routes
import { authRoutes } from "./routes/index.js";

export const app = express();

// Security middleware
app.use(helmet());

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

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Server is running"
    });
});

//! routes

// Authentication routes
app.use("/api/v1/auth", authRoutes);

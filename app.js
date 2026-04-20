import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// ----------------- import error handling -------
import errorHandler from "./middleware/errorHandler.middleware.js";
import { NotFound } from "./errors/errors.error.js";

// ----------------- import routes ---------------
import authRoute from "./routes/auth.route.js";

// ----------------- Use -------------------------
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true,
  }),
);
app.use(express.json());

// ----------------- Routes ----------------------
app.use("/api/auth", authRoute);

// ----------------- Status ----------------------
app.get("/status", (req, res) => {
  res.status(200).json({
    success: true,
    status: "OK",
    service: "Analysis",
    uptime: process.uptime(),
    env: process.env.NODE_ENV,
    timestamp: new Date().toString(),
  });
});

// ----------------- Error handling --------------
app.use((req, res, next) => next(new NotFound("Page not found")));
app.use(errorHandler);

export default app;

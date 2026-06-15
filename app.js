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
import frameworkRoute from "./routes/framework.route.js";
import organizationRoute from "./routes/organization.route.js";
import productRoute from "./routes/product.route.js";
import complianceRoute from "./routes/compliance.route.js";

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
app.use("/api/organization", organizationRoute);
app.use("/api/framework", frameworkRoute);
app.use("/api/product", productRoute);
app.use("/api/compliance", complianceRoute);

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

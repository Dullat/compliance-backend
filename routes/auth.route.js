import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  getUser,
} from "../controllers/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.route("/register").post(registerUser);
router.route("/signin").post(loginUser);
router.route("/logout").post(logoutUser);
router.route("/get-user").get(protect, getUser);

export default router;

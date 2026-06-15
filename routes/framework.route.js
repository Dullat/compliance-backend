import express from "express";
import {
  createFrameWork,
  getFramework,
} from "../controllers/framework.controller.js";
import { isAdmin, protect } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/create", protect, isAdmin, createFrameWork);
router.get("/get-frameworks", getFramework);

export default router;

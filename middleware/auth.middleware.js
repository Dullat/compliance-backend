import { BadRequest, Unauthorized, Forbidden } from "../errors/errors.error.js";
import jwt from "jsonwebtoken";
import "dotenv/config";

export const protect = async (req, res, next) => {
  try {
    const accessToken = req.cookies.accessToken;

    if (!accessToken)
      throw new Unauthorized("Access denied, no accessToken provided");

    try {
      const decoded = jwt.verify(accessToken, process.env.JWT_ACCESS_SECRET);
      req.user = decoded;
      next();
    } catch (err) {
      throw new Unauthorized("Invalid or expired token");
    }
  } catch (err) {
    next(err);
  }
};

export const isAdmin = async (req, res, next) => {
  try {
    if (req.user.role !== "admin") throw new Forbidden("Access denied");
    next();
  } catch (err) {
    next(err);
  }
};

export const isUser = async (req, res, next) => {
  try {
    if (req.user.role !== "user") throw new Forbidden("Access denied");
    next();
  } catch (err) {
    next(err);
  }
};

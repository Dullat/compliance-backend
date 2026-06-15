import Auth from "../models/auth.model.js";
import { BadRequest, NotFound } from "../errors/errors.error.js";
import genToken from "../utils/genToken.js";

import crypto from "crypto";

export const registerUser = async (req, res, next) => {
  try {
    const { userName, email, password } = req.body;

    if (!userName || !email || !password)
      throw new BadRequest("Please privide all fields");

    const doesUserExist = await Auth.findOne({ email });

    if (doesUserExist) throw new BadRequest("User already exist");

    const user = await Auth.create({ email, password, userName });

    res.status(201).json({
      success: true,
      message: "user created successfully",
      user: {
        userName: user.userName,
        email: user.email,
      },
    });
  } catch (err) {
    next(err);
  }
};

export const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) throw new BadRequest("Please provide credentilas");

    const user = await Auth.findOne({ email });

    if (!user) throw new BadRequest("User does not exist");

    const passCorrect = await user.comparePassword(password);

    if (!passCorrect) throw new BadRequest("Wrong Credentials");

    const { accessToken, refreshToken } = genToken({
      _id: user._id,
      email: user.email,
      role: user.role,
    });

    const hashedToken = await crypto
      .createHash("sha256")
      .update(refreshToken)
      .digest("hex");

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: false,
      sameSite: "strict",
      maxAge: 1000 * 60 * 60 * 24,
    });

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        email: user.email,
      },
      hashedToken,
    });
  } catch (err) {
    next(err);
  }
};

export const getUser = async (req, res, next) => {
  try {
    const { _id: id } = req.user;

    if (!id) throw new BadRequest();

    const user = await Auth.findById(id).select("-password");

    if (!user) throw new NotFound("User not found");

    res.status(200).json({
      success: true,
      message: "User found successfully",
      user,
    });
  } catch (err) {
    next(err);
  }
};

export const logoutUser = async (req, res, next) => {
  try {
    // const { email } = req.body;

    // if (!email) throw new BadRequest();

    res.clearCookie("accessToken", {
      httpOnly: true,
      sameSite: "strict",
      secure: false,
    });

    res.status(200).json({
      success: true,
      message: "User logged-out successfully",
    });
  } catch (err) {
    next(err);
  }
};

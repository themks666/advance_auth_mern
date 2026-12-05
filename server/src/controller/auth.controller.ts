import type { Request, Response } from "express";
import crypto from "crypto";
import { loginSchema, registerSchema } from "../schemas/auth.schema.js";
import { UserModel } from "../models/auth.model.js";
import bcrypt from "bcryptjs";
import {
  generateAccessToken,
  generateRefreshToken,
} from "../lib/generateToken.js";
import { createEmailVerificationToken, sendEmail } from "../lib/email.js";

export const register = async (req: Request, res: Response) => {
  try {
    const result = registerSchema.safeParse(req.body);
    if (!result.success) {
      return res.json({ status: 400, message: "All fields are required! " });
    }
    const { username, email, password } = result.data;
    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await UserModel.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res
        .status(409)
        .json({ success: false, message: "The user already exists " });
    }
    const genSalt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, genSalt);
    const { verificationToken, hashedToken, expiresIn } =
      createEmailVerificationToken();
    const newUserAccount = await UserModel.create({
      email: normalizedEmail,
      password: hashedPassword,
      username,
      isEmailVerified: false,
      twoFactorEnabled: false,
      emailVerificationToken: hashedToken,
      emailVerificationTokenExpiresIn: expiresIn,
    });
    await sendEmail(
      newUserAccount.email,
      newUserAccount.username,
      verificationToken,
    );
    // await generateAccessToken(newUserAccount._id.toString(), res);
    res.status(200).json({
      message: "User has been registered Successfully",
      success: true,
    });
  } catch (error) {
    console.log(error);
    
    return res
      .status(500)
      .json({ success: false, message: "Internal server Error" });
  }
};

export const verifyEmail = async (req: Request, res: Response) => {
  const token = String(req.query?.token || req.body?.token || "");
  if (!token) {
    return res.status(400).json({ success: false, message: "Token not found" });
  }
  try {
    const hashedToken = crypto.createHash("sha256").update(token).digest("hex");
    const user = await UserModel.findOne({
      $and: [
        {
          emailVerificationToken: hashedToken,
        },
        {
          emailVerificationTokenExpiresIn: {
            $gt: new Date(),
          },
        },
      ],
    });
    if (!user) {
      return res
        .status(404)
        .json({ success: false, message: "User not found " });
    }
    if (user.isEmailVerified) {
      return res
        .status(404)
        .json({ success: false, message: "Email Already validated " });
    }

    user.isEmailVerified = true;
    user.emailVerificationToken = undefined;
    user.emailVerificationTokenExpiresIn = undefined;
    await user.save();
    res.status(200).json({
      message: "Email has been verified Successfully",
      success: true,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server Error" });
  }
};

export const loginUser = async (req: Request, res: Response) => {
  const result = loginSchema.safeParse(req.body);
  if (!result.success) {
    return res.json({ status: 400, message: "All fields are required! " });
  }
  try {
    const { email, password } = result.data;
    const normalizedEmail = email.toLowerCase().trim();
    const userExist = await UserModel.findOne({ email: normalizedEmail });
    if (!userExist) {
      return res
        .status(409)
        .json({ success: false, message: "The user doesn't exists " });
    }
    if (!userExist.isEmailVerified) {
      return res.status(400).json({
        success: false,
        message: "Please verify you email before loggin in",
      });
    }
    const matchedPassword = await bcrypt.compare(password, userExist.password);
    if (!matchedPassword) {
      return res
        .status(403)
        .json({ success: false, message: "Invalid credientials" });
    }
    const accessToken = await generateAccessToken({
      userId: userExist._id.toString(),
      role: userExist.role,
    });
    const refreshToken = await generateRefreshToken({
      userId: userExist._id.toString(),
    });
    const {
      password: _password,
      emailVerificationToken,
      resetPasswordToken,
      ...safeuser
    } = userExist.toObject();
    res.cookie("refreshToken", refreshToken, {
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 60 * 60 * 1000,
      sameSite: process.env.NODE_ENV === "production",
      httpOnly: true,
    });
    return res.status(200).json({
      success: true,
      accessToken,
      message: "Logged In successfully",
      user: safeuser,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server Error" });
  }
};

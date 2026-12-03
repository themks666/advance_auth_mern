import type { Request, Response } from "express";
import z from "zod";
import { registerSchema } from "../schemas/auth.schema.js";
import { UserModel } from "../models/auth.model.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../lib/generateToken.js";
import { createEmailVerificationToken, sendEmail } from "../lib/email.js";

export const register = async (req: Request, res: Response) => {
  try {
    console.log("test 3");
    
    const result = registerSchema.safeParse(req.body);
    if (!result.success) {
      return res.json({ status: 400, message: "All fields are required! " });
    }
    const { username, email, password } = result.data;
    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await UserModel.findOne({ email: normalizedEmail });
    if (existingUser) {
      return res.status(409).json({ status: 400, message: "The user already exists " });
    }
    const genSalt = await bcrypt.genSalt(10)
    const hashedPassword = await bcrypt.hash(password, genSalt);
    const {verificationToken, hashedToken, expiresIn } = createEmailVerificationToken()
    const newUserAccount = await UserModel.create({
      email: normalizedEmail,
      password: hashedPassword,
      username,
      isEmailVerified:false,
      twoFactorEnabled:false,
      emailVerificationToken: hashedToken,
      emailVerificationTokenExpiresIn:expiresIn
    })
    await sendEmail(newUserAccount.email, newUserAccount.username, verificationToken)
    await generateToken(newUserAccount._id.toString(), res)

  } catch (error) {}
};

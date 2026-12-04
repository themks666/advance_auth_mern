import type { Response } from "express";
import jwt from "jsonwebtoken";

export const generateAccessToken = async (userId: string, res: Response) => {
  const geneToken = await jwt.sign({ userId }, process.env.JWT_ACCESS_SECRET!, {
    expiresIn: "7d",
  });
  res.cookie("token", geneToken, {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
};

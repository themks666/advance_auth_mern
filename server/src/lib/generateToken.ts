import type { Response } from "express";
import jwt from "jsonwebtoken";

export const generateAccessToken = async ({
  userId,
  role,
}: {
  userId: string;
  role: "admin" | "superAdmin" | "user";
}) => {
  const geneToken = await jwt.sign(
    { userId, role },
    process.env.JWT_ACCESS_SECRET!,
    {
      expiresIn: "15m",
    },
  );
  return geneToken;
};

export const generateRefreshToken = async ({ userId }: { userId: string }) => {
  const geneToken = await jwt.sign(
    { userId },
    process.env.JWT_REFRESH_SECRET!,
    {
      expiresIn: "7d",
    },
  );

  return geneToken;
};

import mongoose, { type InferSchemaType } from "mongoose";

const userSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    image: {
      type: String,
    },
    username: {
      type: String,
      required: true,
      unique: true,
    },
    isEmailVerified: {
      type: Boolean,
      required: true,
      defauilt: false,
    },
    emailVerificationToken: {
      type: String,
    },
    emailVerificationTokenExpiresIn: {
      type: Date,
    },
    twoFactorEnabled: {
      type: Boolean,
      default: false,
    },
    twoFactorSecret: {
      type: String,
      default: undefined,
    },
    tokenVersion: {
      type: Number,
      default: 0,
    },
    resetPasswordToken: {
      type: String,
      default: undefined,
    },
    resetPasswordExpires: {
      type: Date,
      default: undefined,
    },
    banDetails: {
      isBanned: {
        type: Boolean,
        default: false,
      },
      bannedReason: {
        type: String,
        required: true,
      },
      bannedDate: {
        type: Date,
      },
    },
    role: {
      type: String,
      enum: {
        values: ["user", "admin", "superAdmin"],
        message: "{Values} is not supported",
      },
      default: "user",
    },
  },
  { timestamps: true },
);
export type UserType = InferSchemaType<typeof userSchema>;
export const UserModel = mongoose.model("User", userSchema);

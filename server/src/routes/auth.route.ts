import express from "express";
import { loginUser, register, verifyEmail } from "../controller/auth.controller.js";
const router = express.Router()

router.post("/register", register)
router.post("/login", loginUser)
router.get("/verify-email", verifyEmail)

export {router as AuthRouter}
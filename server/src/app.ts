import cors from "cors"
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { AuthRouter } from "./routes/auth.route.js";
dotenv.config()
export const app = express()
app.use(express.json())
app.use(cors())
app.use(cookieParser())
app.use("/api/auth", AuthRouter)

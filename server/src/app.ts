import cors from "cors"
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import { AuthRouter } from "./routes/auth.route.js";
import { CategoryRouter } from "./routes/category.route.js";
import { CommentRouter } from "./routes/comment.route.js";
import { ReportRouter } from "./routes/report.route.js";
dotenv.config()
export const app = express()
app.use(express.json())
app.use(cors())
app.use(cookieParser())
app.use("/api/auth", AuthRouter)
app.use("/api/category", CategoryRouter)
app.use("/api/comment", CommentRouter)
app.use("/api/report", ReportRouter)

import cors from "cors"
import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
dotenv.config()
export const app = express()
app.use(express.json())
app.use(cors())
app.use(cookieParser())


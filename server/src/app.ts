import cors from "cors"
import express from "express";
import dotenv from "dotenv";
dotenv.config()
export const app = express()
app.use(express.json())
app.use(cors())


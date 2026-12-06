import express from "express";
import { createReport, deleteReport, getEveryReport, getSingleReport, updateReport } from "../controller/report.controller.js";
const router = express.Router()

router.get("/single", getSingleReport)
router.get("every", getEveryReport)
router.post("/create", createReport)
router.put("/update", updateReport)
router.delete("/delete", deleteReport)

export {router as ReportRouter}
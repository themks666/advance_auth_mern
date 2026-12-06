import express from "express";
import { createCategory, deleteCategory, getCategory, updateCategory } from "../controller/category.controller.js";
const router = express.Router()

router.post("/create", createCategory)
router.get("/get", getCategory)
router.put("/update", updateCategory)
router.delete("/delete", deleteCategory)

export {router as CategoryRouter}
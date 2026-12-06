import express from "express";
import { createCategory, deleteCategory, getAllCategory, updateCategory } from "../controller/category.controller.js";
const router = express.Router()

router.post("/create", createCategory)
router.get("/get", getAllCategory)
router.put("/update", updateCategory)
router.delete("/delete", deleteCategory)

export {router as CategoryRouter}
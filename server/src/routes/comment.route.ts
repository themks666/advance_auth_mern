import express from "express";
import { createComment, deleteComment, getComment, updateComment } from "../controller/comment.controller.js";
const router = express.Router()

router.post("/create", createComment)
router.get("/get", getComment)
router.put("/update", updateComment)
router.delete("/delete", deleteComment)

export {router as CommentRouter}
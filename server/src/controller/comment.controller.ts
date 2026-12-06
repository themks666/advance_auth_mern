import type { Request, Response } from "express";

export const createComment = async (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const getComment = async (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const updateComment = async (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const deleteComment = async (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};

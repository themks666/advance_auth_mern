import type { Request, Response } from "express";

export const createCategory = async (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const getCategory = async (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const updateCategory = async (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const deleteCategory = async (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};

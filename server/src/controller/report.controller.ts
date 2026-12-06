import type { Request, Response } from "express";

export const getSingleReport = (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const getEveryReport = (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const createReport = (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const updateReport = (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const deleteReport = (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const getAdminReports = (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};
export const increaseReportView = (req:Request, res:Response) => {
  try {
      return res.status(200).json({message:""})
  } catch (error:any) {
    return res
      .status(500)
      .json({ message: "Internal server Error! ", error: error.message });
  }
};

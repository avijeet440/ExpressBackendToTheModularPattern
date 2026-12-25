import { Response } from "express";
import { TRespone } from "./typeUtils";

export const sendResponse = <T>(res: Response, data: TRespone<T>) => {
  res.status(data.statusCode).json({
    success: data.success,
    message: data.message,
    data: data.data,
    error: data.error,
  });
};

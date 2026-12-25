import { Request, Response } from "express";
import { profileService } from "./profile.service";
import { sendResponse } from "../../utils/sendResponse";

const createUserProfile = async (req: Request, res: Response) => {
  try {
    const result = await profileService.createUserProfileIntoDB(req.body);
    console.log(result);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "USER profile CREATED!!",
      data: result.rows[0],
    });
    console.log(result);
    //   console.log(password);
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

export const profileController = {
  createUserProfile,
};

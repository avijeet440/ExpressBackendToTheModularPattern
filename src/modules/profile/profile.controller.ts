import { Request, Response } from "express";
import { profileService } from "./profile.service";

const createUserProfile = async (req: Request, res: Response) => {
  try {
    const result = await profileService.createUserProfileIntoDB(req.body);
    console.log(result);
    res.status(201).json({
      success: true,
      message: "USER profile CREATED!!",
      data: result.rows[0],
    });
    console.log(result);
    //   console.log(password);
  } catch (error: any) {
    res.status(500).json({
      success: true,
      message: error?.message,
      error: error,
    });
  }
};

export const profileController = {
  createUserProfile,
};

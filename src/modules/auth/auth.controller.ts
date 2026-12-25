import { Request, Response } from "express";
import { authService } from "./auth.service";
import { sendResponse } from "../../utils/sendResponse";

const loginUser = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginUserIntoDB(req.body);
    const { refreshToken } = result;
    res.cookie(
      "refreshToken",
      refreshToken,

      {
        secure: false, //http = false, https= true jokhon amra locale chalabo takhon secure false ar production e true.
        httpOnly: true, // httpOnly: true, httpOnly is used to prevent xss attack
        sameSite: "lax", // "none","strict","lax" Prevent CSRF
        //  maxAge:
        path: "/",
        domain: "localhost", //.example.com,in production
      },
    );

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "User logged in successFully!",
      data: result,
    });
    // console.log(result);
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

const generateAccessToken = async (req: Request, res: Response) => {
  try {
    // console.log(req.cookies);
    console.log(req.cookies.refreshToken);
    const result = await authService.generateAccessToken(
      req.cookies.refreshToken,
    );

    /*  res.status(200).json({
      success: true,
      message: "AccessToken generated  successFully!",
      data: result,
    }); */
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "AccessToken generated  successFully!",
      data: result,
    });
    // console.log(result);
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: error?.message,
      error: error,
    });
  }
};

export const authController = {
  loginUser,
  generateAccessToken,
};

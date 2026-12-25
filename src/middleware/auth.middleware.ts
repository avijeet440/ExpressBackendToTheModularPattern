import type { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";
import { pool } from "../db";
import { Role } from "../types";
import { sendResponse } from "../utils/sendResponse";
const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // console.log(roles);
      //   console.log("This is protected route!");
      //   console.log(req);
      //1 Check if the token exist
      //2 verify the token to get user data who is going to get the protected data.
      //3 verify the user if exists or not in the database using query
      //4 check the status
      //5 place the user object inside the request body of express namespace

      //   console.log(req.headers);
      //   console.log(req.headers.authorization);

      const token = req.headers.authorization;
      if (!token) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized access",
        });
      }

      const decode = jwt.verify(
        token as string,
        config.access_secret,
      ) as JwtPayload;

      console.log(decode);

      const user = await pool.query(`SELECT *FROM users WHERE email = $1`, [
        decode.email,
      ]);
      //   console.log(user);
      //   console.log(user.rows[0]);

      if (user.rowCount === 0) {
        /* return res.status(404).json({
          success: false,
          message: "User not found",
        });
 */
        return sendResponse(res, {
          statusCode: 404,
          success: false,
          message: "USER NOT FOUND!!",
        });
      }
      delete user.rows[0].password;

      if (!user.rows[0].is_active) {
        /*   return res.status(403).json({
          success: false,
          message: "Forbidden!!",
        }); */
        return sendResponse(res, {
          statusCode: 403,
          success: false,
          message: "Forbidden!!",
        });
      }

      //console.log(req);
      //req:{body:undefined,}
      if (roles.length && !roles.includes(user.rows[0].role)) {
       /*  return res.status(401).json({
          success: false,
          message: "Unauthorized access!!",
        }); */
        return sendResponse(res, {
          statusCode: 404,
          success: false,
          message: "Unauthorized access!!",
        });
      }

      req.user = decode;
      // req er modhye body ache kintu user nai ekhon amar user er decode er value ta seta set korbo
      //req:{body:undefined,user:""} ekhon user property asign korlam jetar value hobe decode er value
      //   console.log(req);

      next();
    } catch (error) {
      next(error);
    }
  };
};

export default auth;

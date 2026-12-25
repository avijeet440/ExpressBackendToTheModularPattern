import express, {
  type Application,
  type Request,
  type Response,
  type NextFunction,
} from "express";
// import { Pool } from "pg";
// import config from "./config";
import { pool } from "./db";
import config from "./config";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
import fs from "fs";
import { logger } from "./middleware/logger";
import { globalErrorHandler } from "./middleware/globalErrorHandler";
import cookieParser from "cookie-parser";
// import { Pool } from "pg";
import cors from "cors";
const app: Application = express();
// const port = 5000;

// Built-in/custom middle-ware
//we can use third-party middleware
// Adds headers: Access-Control-Allow-Origin: *

const corsOptions = {
  origin: ["http://localhost:3000"],
  optionsSuccessStatus: 200, //
};
app.use(cors(corsOptions));
app.use(cookieParser());
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.use(logger);
// console.log("Method,URL,Time:", req.method, req.url, Date.now());

app.get("/", (req: Request, res: Response) => {
  //   res.send("this is root route");
  // console.log(req);
  // console.log(req.headers);
  res.status(200).json({
    success: true,
    message: "this is root route",
    author: "PH",
  });
});

app.use("/api/v1/users", userRoute);
app.use("/api/v1/profile", profileRoute);
app.use("/api/v1/auth", authRoute);

// Global Error Handling Middleware
app.use(globalErrorHandler);
export default app;

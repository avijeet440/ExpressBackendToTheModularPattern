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
// import { Pool } from "pg";
const app: Application = express();
// const port = 5000;

// Built-in/custom middle-ware
//we can use third-party middleware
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

export default app;

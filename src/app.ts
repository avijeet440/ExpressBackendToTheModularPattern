import express, { Application, Request, Response } from "express";
// import { Pool } from "pg";
// import config from "./config";
import { pool } from "./db";
import config from "./config";
import { userRoute } from "./modules/users/user.route";
import { profileRoute } from "./modules/profile/profile.route";
import { authRoute } from "./modules/auth/auth.route";
// import { Pool } from "pg";
const app: Application = express();
// const port = 5000;

// middle-ware
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req: Request, res: Response) => {
  //   res.send("this is root route");
  //   console.log(req);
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

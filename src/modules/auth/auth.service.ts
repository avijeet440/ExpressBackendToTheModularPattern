import config from "../../config";
import { pool } from "../../db";
import { Login } from "./auth.interface";
import bcrypt from "bcryptjs";
import jwt, { JwtPayload } from "jsonwebtoken";

const loginUserIntoDB = async (bodyInformation: Login) => {
  // Check if the user exist
  // Check if the password match
  // Check the user status
  // If user or client credentials passes all then generate jwt token

  const { email, password } = bodyInformation;

  const user = await pool.query(`SELECT * FROM users WHERE email=$1`, [email]);
  // console.log(user);
  // console.log(user.rows[0]);
  console.log(user.rows[0].role);

  //   console.log(user.rows[0]);
  if (user.rowCount === 0) {
    throw new Error("Invalid credentials");
  }

  const matchPassword = await bcrypt.compare(password, user.rows[0].password);
  if (!matchPassword) {
    throw new Error("Invalid credentials");
  }

  if (!user.rows[0].is_active) {
    throw new Error("Access Denied!!");
  }

  const { id, name, role, age } = user.rows[0];
  const jwtPayload = { id, name, email: user.rows[0].email, role, age };
  const accessToken = jwt.sign(jwtPayload, config.access_secret, {
    expiresIn: "1h",
  });
  const refreshToken = jwt.sign(jwtPayload, config.refresh_secret, {
    expiresIn: "10d",
  });

  delete user.rows[0].password;
  return { accessToken, refreshToken, user: user.rows[0] };
};

const generateAccessToken = async (token: string) => {
  if (!token) {
    throw new Error("Unauthorized access");
  }

  const decode = jwt.verify(
    token as string,
    config.refresh_secret,
  ) as JwtPayload;

  // console.log(decode);

  const user = await pool.query(`SELECT *FROM users WHERE email = $1`, [
    decode.email,
  ]);
  //   console.log(user);
  //   console.log(user.rows[0]);

  if (user.rowCount === 0) {
    throw new Error("User not found");
  }
  delete user.rows[0].password;

  if (!user.rows[0].is_active) {
    throw new Error("Access Denied");
  }

  const { id, name, role, age } = user.rows[0];
  const jwtPayload = { id, name, email: user.rows[0].email, role, age };
  const newGenerateAccessToken = jwt.sign(jwtPayload, config.access_secret, {
    expiresIn: "1h",
  });
  return { newGenerateAccessToken };
};
export const authService = {
  loginUserIntoDB,
  generateAccessToken,
};

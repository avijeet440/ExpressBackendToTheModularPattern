import { pool } from "../../db";
import { IUser } from "./user.interface";
import bcrypt from "bcryptjs";

const createUserIntoDB = async (bodyInformation: IUser) => {
  //   console.log(req.body);
  const { name, email, password, age, role } = bodyInformation;
  //hashing password
  const hashPassword = await bcrypt.hash(password, 10);
  //   console.log(hash);
  const result = await pool.query(
    ` INSERT INTO users (name,email,password,age,role) VALUES($1,$2,$3,$4,COALESCE($5,'user')) RETURNING *  `,
    //keep the hashedPassword to your NEONDB database
    [name, email, hashPassword, age, role],
  );

  //use delete method to ommit the password in response
  delete result.rows[0].password;
  //   delete result.rows[0].age;
  return result;
};

const getAllUsersFromDB = async () => {
  const result = await pool.query(`
        SELECT * FROM  users
        `);
  result.rows.forEach((row) => delete row.password);
  return result;
};

const getSingleUserFromDB = async (id: string) => {
  const result = await pool.query(`SELECT * FROM users WHERE id = $1`, [id]);
  return result;
};

const updateUserFromDB = async (
  id: string,
  bodyInformation: Partial<IUser>,
) => {
  const { name, password, age, is_active } = bodyInformation;
  const hashedPassword = password ? await bcrypt.hash(password, 10) : null;
  const result = await pool.query(
    `
        UPDATE users 
        SET 
        name =  COALESCE($1, name),
        password =  COALESCE($2, password),
        age = COALESCE($3,age),
        is_active= COALESCE($4, is_active),
        updated_at = NOW()
        WHERE id = $5 RETURNING * `,
    [name ?? null, hashedPassword ?? null, age ?? null, is_active ?? null, id],
  );
  return result;
};

const deleteUserFromDB = async (id: string) => {
  const result = await pool.query(
    ` 
        DELETE FROM users WHERE id = $1
        `,
    [id],
  );
  return result;
};
export const userService = {
  createUserIntoDB,
  getAllUsersFromDB,
  getSingleUserFromDB,
  updateUserFromDB,
  deleteUserFromDB,
};

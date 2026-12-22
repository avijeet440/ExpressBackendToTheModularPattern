import { pool } from "../../db";
import { Profile } from "./profile.interface";

const createUserProfileIntoDB = async (bodyInformation: Profile) => {
  const { user_id, bio, address, phone, gender } = bodyInformation;

  const user = await pool.query(
    `
    SELECT * FROM users WHERE id=$1`,
    [user_id],
  );

  if (user.rowCount === 0) {
    throw new Error("USER NOT FOUND");
  }
  console.log(user);

  const result = await pool.query(
    `
    INSERT INTO profile (user_id,bio,address,phone,gender) VALUES ($1, $2, $3, $4,$5)
    `,
    [user_id, bio, address, phone, gender],
  );
  /* console.log(result); */
  return result;
};

export const profileService = {
  createUserProfileIntoDB,
};

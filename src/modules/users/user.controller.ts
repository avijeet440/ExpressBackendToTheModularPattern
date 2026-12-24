import { Request, Response } from "express";
import { pool } from "../../db";
import { userService } from "./user.service";

//Insert a users table's values from client to  the  dadabase
const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);
    // console.log(result);
    res.status(201).json({
      success: true,
      message: "USER CREATED!!",
      data: result.rows[0],
    });
    //   console.log(password);
  } catch (error: any) {
    res.status(500).json({
      success: true,
      message: error?.message,
      error: error,
    });
  }
};

// Get all data from database using the query
const getAllUsers = async (req: Request, res: Response) => {
  try {
    // console.log(req);
    console.log("From controller:", req.user);
    const result = await userService.getAllUsersFromDB();
    res.status(200).json({
      success: true,
      message: "USER FETCHED SUCCESSFULLY!!",
      data: result.rows,
    });
    // console.log(result);
  } catch (error: any) {
    res.status(500).json({
      success: true,
      message: error?.message,
      error: error,
    });
  }
};

// get single data by using the :id params and fire the query
const getSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // const id = req.params.id;

    const result = await userService.getSingleUserFromDB(id as string);
    if (result.rowCount === 0) {
      /*    console.log(result); */
      res.status(404).json({
        success: false,
        message: "USER NOT FOUND!!",
        // data: result.rows[0],
      });
    }

    console.log(result);
    res.status(200).json({
      success: true,
      message: "USER FETCHED SUCCESSFULLY!!",
      data: result.rows,
    });
  } catch (error: any) {
    res.status(500).json({
      success: true,
      message: error?.message,
      error: error,
    });
  }
};

// Update user by id and specified the fields
const updateUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // const id = req.params.id;

    const result = await userService.updateUserFromDB(id as string, req.body);
    if (result.rowCount === 0) {
      /*    console.log(result); */
      res.status(404).json({
        success: false,
        message: "USER NOT FOUND!!",
        // data: result.rows[0],
      });
    }
    console.log(result);
    res.status(200).json({
      success: true,
      message: "USER updated SUCCESSFULLY!!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: true,
      message: error?.message,
      error: error,
    });
  }
};

// Delete user by Id
const deleteUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // const id = req.params.id;
    const result = await userService.deleteUserFromDB(id as string);

    if (result.rowCount === 0) {
      /*    console.log(result); */
      res.status(404).json({
        success: false,
        message: "USER NOT FOUND!!",
        // data: result.rows[0],
      });
    }
    console.log(result);
    res.status(200).json({
      success: true,
      message: "USER DELETED SUCCESSFULLY!!",
      data: result.rows[0],
    });
  } catch (error: any) {
    res.status(500).json({
      success: true,
      message: error?.message,
      error: error,
    });
  }
};

export const userController = {
  createUser,
  getAllUsers,
  getSingleUser,
  updateUser,
  deleteUser,
};

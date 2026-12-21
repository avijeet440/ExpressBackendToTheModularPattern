import express, { Application, Request, Response } from "express";
import { Pool } from "pg";
import config from "./config";
const app: Application = express();
// const port = 5000;

// middle-ware
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({ extended: true }));

// Create Pool or connection with express server to NEONDB server
const pool = new Pool({
  connectionString: config.connection_string,
});
// console.log(pool);

// Create a database table inside the neondb
const initDB = async () => {
  try {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS users(
        id SERIAL PRIMARY KEY,
        name VARCHAR(255),
        email VARCHAR(255) UNIQUE NOT NULL,
        password VARCHAR(255) NOT NULL,
        age INT,
        is_Active BOOLEAN DEFAULT true,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()

        );`);
    console.log("Database Connected!!");
  } catch (error) {
    console.log(error);
  }
};
initDB();

app.get("/", (req: Request, res: Response) => {
  //   res.send("this is root route");
  //   console.log(req);
  res.status(200).json({
    success: true,
    message: "this is root route",
    author: "PH",
  });
});

//Insert a users table's values from client to  the  dadabase
app.post("/api/v1/users", async (req: Request, res: Response) => {
  try {
    //   console.log(req.body);
    const { name, email, password, age } = req.body;
    const result = await pool.query(
      ` INSERT INTO users (name,email,password,age) VALUES($1,$2,$3,$4) RETURNING *`,
      [name, email, password, age],
    );
    console.log(result);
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
});

// Get all data from database using the query
app.get("/api/v1/users", async (req: Request, res: Response) => {
  try {
    const result = await pool.query(`
      SELECT * FROM  users
      `);

    res.status(200).json({
      success: true,
      message: "USER FETCHED SUCCESSFULLY!!",
      data: result.rows,
    });
    console.log(result);
  } catch (error: any) {
    res.status(500).json({
      success: true,
      message: error?.message,
      error: error,
    });
  }
});

// get single data by using the :id params and fire the query
app.get("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // const id = req.params.id;
    const result = await pool.query(
      `
    
      SELECT * FROM users WHERE id = $1`,
      [id],
    );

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
});

// Update user by id and specified the fields
app.put("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // const id = req.params.id;
    const { name, password, age, is_Active } = req.body;
    const result = await pool.query(
      `
      UPDATE users 
      SET 
      name =  COALESCE($1, name),
      password =  COALESCE($2, password),
      age = COALESCE($3,age),
      is_Active= COALESCE($4, is_Active),
      updated_at = NOW()
      WHERE id = $5 RETURNING * `,
      [name ?? null, password ?? null, age ?? null, is_Active ?? null, id],
    );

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
});

app.delete("/api/v1/users/:id", async (req: Request, res: Response) => {
  try {
    const { id } = req.params; // const id = req.params.id;

    const result = await pool.query(
      ` 
    DELETE FROM users WHERE id = $1
    `,
      [id],
    );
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
});

app.listen(config.port, () => {
  console.log(`The express server is running on the port : ${config.port} `);
});

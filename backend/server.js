import express from "express";
import cors from "cors";
import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

const app = express();
const port = process.env.PORT || 4000;

// Create PostgreSQL connection pool using individual environment variables
const pool = new Pool({
  host: process.env.RDS_HOSTNAME || "localhost",
  port: parseInt(process.env.RDS_PORT || "5432"),
  user: process.env.RDS_USERNAME || "postgres",
  password: process.env.RDS_PASSWORD,
  database: process.env.RDS_DB_NAME || process.env.DB_NAME,
});

// Test database connection
pool.on("connect", () => {
  console.log("Connected to PostgreSQL database");
});

pool.on("error", (err) => {
  console.error("Unexpected error on idle client", err);
  process.exit(-1);
});

app.use(cors());
app.use(express.json());

// Simple health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Dino Camp backend is running" });
});

// Get all users
app.get("/api/users", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT id, first_name, last_name, email, username FROM users ORDER BY id"
    );
    res.json(result.rows);
  } catch (error) {
    console.error("Error fetching users:", error);
    const errorMessage = error.code === "42P01" 
      ? "Database table 'users' does not exist. Run the schema.sql file first."
      : error.code === "ECONNREFUSED"
      ? "Cannot connect to database. Check your database connection settings."
      : `Database error: ${error.message}`;
    res.status(500).json({ error: errorMessage });
  }
});

// Update user username
app.put("/api/users/:id/username", async (req, res) => {
  try {
    const { id } = req.params;
    const { username } = req.body;

    if (!username || username.trim() === "") {
      return res.status(400).json({ error: "Username is required" });
    }

    const result = await pool.query(
      "UPDATE users SET username = $1 WHERE id = $2 RETURNING id, first_name, last_name, email, username",
      [username.trim(), id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.json(result.rows[0]);
  } catch (error) {
    console.error("Error updating username:", error);
    if (error.code === "23505") {
      // Unique constraint violation
      res.status(409).json({ error: "Username already exists" });
    } else {
      res.status(500).json({ error: "Failed to update username" });
    }
  }
});

app.get("/", (req, res) => {
  res.send("Dino Camp backend is running");
});

app.listen(port, () => {
  console.log(`Dino Camp backend listening on port ${port}`);
});


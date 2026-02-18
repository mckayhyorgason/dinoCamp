import express from "express";
import cors from "cors";

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Simple health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", message: "Dino Camp backend is running" });
});

// Example placeholder route for users; you can later connect this to Postgres
app.get("/api/users", (req, res) => {
  res.json([
    { id: 1, firstName: "Demo", lastName: "User", email: "demo1@example.com" },
  ]);
});

app.get("/", (req, res) => {
  res.send("Dino Camp backend is running");
});

app.listen(port, () => {
  console.log(`Dino Camp backend listening on port ${port}`);
});


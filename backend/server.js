
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";

import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";

import { pool } from "./config/db.js";
import leadRoutes from "./routes/lead.routes.js";
import authRoutes from "./routes/auth.routes.js";
import { errorHandler } from "./middleware/error.middleware.js";



const app = express();

app.use(cors());
app.use(express.json());
app.use(helmet());
app.use(morgan("dev"));

// TEST DB ROUTE
app.get("/test-db", async (req, res) => {
  try {
    const result = await pool.query("SELECT NOW()");
    res.json(result.rows);
  } catch (err) {
    console.error("DB ERROR FULL:", err);
    res.status(500).json({ error: err.message });
  }
});
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100
}));

app.use("/api/leads", leadRoutes);
app.use("/api/auth", authRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log("Server running on port", PORT)
);
import express from "express";
import cors from "cors";
import "dotenv/config";
import path from "path";
import { fileURLToPath } from "url";

import { connectDB } from "./config/db.js";
import { errorHandler } from "./middleware/errorHandler.js";
import authRoutes from "./routes/auth.route.js";
import documentRoutes from "./routes/document.route.js";

// ES6 module __dirname alternative
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware to handle CORS
app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Conten-Type", "Authorization"],
    credentials: true,
  }),
);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//Static folder for uploads
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//Routes
app.get("/", (req, res) => {
  res.send("server running");
});

app.use("/api/auth", authRoutes);
app.use("/api/documents", documentRoutes);

app.use(errorHandler);

// 404 Handler
app.use((req, res) => {
  res
    .status(404)
    .json({ success: false, error: "Route not found", statusCode: 404 });
});

// Start server
const PORT = process.env.PORT || 3081;
app.listen(PORT, () => {
  // connect to mongo db
  connectDB();
  console.log(
    `Server is running in ${process.env.NODE_ENV} mode on port ${PORT}`,
  );
});

process.on("unhandledRejection", (err) => {
  console.error(`Error: ${err.message}`);
  process.exit(1);
});

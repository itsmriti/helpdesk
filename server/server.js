import express from "express";
import { MongoClient } from "mongodb";
import authRoutes from "./routes/authRoutes.js";
import ticketRoutes from "./routes/ticketRoutes.js";

const app = express();

const PORT = process.env.PORT || 5000;
const mongoURI = process.env.MONGODB_URI;

// Middleware
app.use(express.json({ limit: "10kb" }));

// Check database configuration
if (!mongoURI) {
  console.error("MONGODB_URI is missing from .env");
  process.exit(1);
}

// Create MongoDB client
const client = new MongoClient(mongoURI, {
  serverSelectionTimeoutMS: 10000,
});

// Select database
const db = client.db("smart_help_desk");

// Authentication routes
app.use("/api/auth", authRoutes(db));
// Ticket routes
app.use("/api/tickets", ticketRoutes(db));

// Default Request
app.get("/", async (req, res) => {
  res.json({
    success: true,
    message: "Smart Help Desk backend is running",
  });
});

// Health check API
app.get("/api/health", async (req, res) => {
  try {
    await db.command({ ping: 1 });

    res.json({
      success: true,
      message: "Smart Help Desk backend is running",
      database: "MongoDB connected",
    });
  } catch {
    res.status(503).json({
      success: false,
      message: "Database connection unavailable",
    });
  }
});

// Handle invalid JSON
app.use((error, req, res, next) => {
  if (error.type === "entity.parse.failed") {
    return res.status(400).json({
      message: "Invalid JSON request.",
    });
  }

  if (error.type === "entity.too.large") {
    return res.status(413).json({
      message: "Request is too large.",
    });
  }

  return res.status(500).json({
    message: "Internal server error.",
  });
});

// Start backend
const startServer = async () => {
  try {
    await client.connect();

    await db.command({ ping: 1 });

    console.log("MongoDB connected successfully");

    // Prevent duplicate email addresses
    await db.collection("users").createIndex({ email: 1 }, { unique: true });

    console.log("Users collection ready");
    // Create tickets collection and index
    await db.collection("tickets").createIndex({
      ownerId: 1,
      createdAt: -1,
    });

    console.log("Tickets collection ready");

    app.listen(PORT, "127.0.0.1", () => {
      console.log(`Server running on http://127.0.0.1:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error.name);
    await client.close();
    process.exit(1);
  }
};

startServer();

import express from "express";
import bcrypt from "bcrypt";
import validator from "validator";
import { rateLimit } from "express-rate-limit";
import { generateToken, protect } from "../middleware/auth.js";
import { ObjectId } from "mongodb";

export default function authRoutes(db) {
  const router = express.Router();

  const users = db.collection("users");

  // Registration rate limiter
  const registerLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    message: {
      message: "Too many attempts. Please try again later.",
    },
  });

  // Login rate limiter
  const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    skipSuccessfulRequests: true,
    message: {
      message: "Too many login attempts. Try again later.",
    },
  });

  // Fallback hash for unknown users
  const dummyHash = bcrypt.hashSync("unused-login-placeholder", 12);

  // ==============================
  // REGISTRATION API
  // ==============================

  router.post("/register", registerLimiter, async (req, res) => {
    try {
      const { fullName, email, password } = req.body ?? {};

      // Check required fields
      if (
        typeof fullName !== "string" ||
        typeof email !== "string" ||
        typeof password !== "string"
      ) {
        return res.status(400).json({
          message: "All fields are required.",
        });
      }

      const cleanName = fullName.trim();
      const cleanEmail = email.trim().toLowerCase();

      // Validate name
      if (cleanName.length < 2 || cleanName.length > 100) {
        return res.status(400).json({
          message: "Name must contain 2 to 100 characters.",
        });
      }

      // Validate email
      if (!validator.isEmail(cleanEmail)) {
        return res.status(400).json({
          message: "Please enter a valid email address.",
        });
      }

      // Validate password
      if (Array.from(password).length < 15) {
        return res.status(400).json({
          message: "Password must contain at least 15 characters.",
        });
      }

      if (Buffer.byteLength(password, "utf8") > 72) {
        return res.status(400).json({
          message: "Password must be 72 bytes or fewer.",
        });
      }

      // Hash password
      const passwordHash = await bcrypt.hash(password, 12);

      // Create user document
      const newUser = {
        fullName: cleanName,
        email: cleanEmail,
        passwordHash,
        role: "user",
        createdAt: new Date(),
      };

      // Save user in MongoDB
      await users.insertOne(newUser);

      return res.status(200).json({
        message: "Registration request processed.",
      });
    } catch (error) {
      // Handle duplicate email addresses
      if (error.code === 11000) {
        return res.status(200).json({
          message: "Registration request processed.",
        });
      }

      console.error("Registration error:", error.name);

      return res.status(500).json({
        message: "Internal server error.",
      });
    }
  });

  // ==============================
  //  API
  // ==============================

  router.post("/login", loginLimiter, async (req, res) => {
    try {
      const { email, password } = req.body ?? {};

      // Check required fields
      if (
        typeof email !== "string" ||
        typeof password !== "string" ||
        !email.trim() ||
        !password
      ) {
        return res.status(400).json({
          message: "Email and password are required.",
        });
      }

      const cleanEmail = email.trim().toLowerCase();

      // Validate credentials
      if (
        !validator.isEmail(cleanEmail) ||
        Buffer.byteLength(password, "utf8") > 72
      ) {
        return res.status(401).json({
          message: "Invalid email or password.",
        });
      }

      // Find user in MongoDB
      const user = await users.findOne({
        email: cleanEmail,
      });

      // Verify password
      const isPasswordValid = await bcrypt.compare(
        password,
        user?.passwordHash ?? dummyHash,
      );

      // Reject incorrect credentials
      if (!user || !isPasswordValid) {
        return res.status(401).json({
          message: "Invalid email or password.",
        });
      }

      // Generate JWT
      const token = generateToken(user._id);

      // Successful login
      res.set("Cache-Control", "no-store");

      return res.status(200).json({
        success: true,
        message: "Login successful",
        token,
        user: {
          id: user._id,
          fullName: user.fullName,
          email: user.email,
          role: user.role,
        },
      });
    } catch (error) {
      console.error("Login error:", error.name);

      return res.status(500).json({
        message: "Internal server error.",
      });
    }
  });

  // Protected user profile API
  router.get("/me", protect, async (req, res) => {
    try {
      const user = await users.findOne(
        { _id: new ObjectId(req.userId) },
        {
          projection: {
            fullName: 1,
            email: 1,
            role: 1,
            createdAt: 1,
          },
        },
      );

      if (!user) {
        return res.status(401).json({
          message: "User account unavailable.",
        });
      }

      res.set("Cache-Control", "no-store");

      return res.status(200).json({
        success: true,
        user,
      });
    } catch (error) {
      console.error("Profile error:", error.name);

      return res.status(500).json({
        message: "Internal server error.",
      });
    }
  });

  return router;
}

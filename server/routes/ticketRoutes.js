import express from "express";
import { ObjectId } from "mongodb";
import { generateToken, protect } from "../middleware/auth.js";
import adminOnly from "../middleware/adminMiddleware.js";

const categories = ["Technical", "Billing", "Account", "Other"];

const priorities = ["Low", "Medium", "High", "Urgent"];

export default function ticketRoutes(db) {
  const router = express.Router();

  const tickets = db.collection("tickets");

  // Create a new ticket
  router.post("/", protect, async (req, res) => {
    try {
      // Get authenticated user
      const userId = req.userId;

      if (!userId || !ObjectId.isValid(userId)) {
        return res.status(401).json({
          message: "Sign in required.",
        });
      }

      // Read ticket details
      const { subject, description, category, priority } = req.body ?? {};

      // Validate ticket details
      if (
        typeof subject !== "string" ||
        subject.trim().length < 3 ||
        subject.trim().length > 140 ||
        typeof description !== "string" ||
        description.trim().length < 5 ||
        description.trim().length > 4000 ||
        !categories.includes(category) ||
        !priorities.includes(priority)
      ) {
        return res.status(400).json({
          message: "Invalid ticket details.",
        });
      }

      const now = new Date();

      // Create ticket document
      const ticket = {
        ownerId: new ObjectId(userId),
        subject: subject.trim(),
        description: description.trim(),
        category,
        priority,
        status: "Open",
        createdAt: now,
        updatedAt: now,
      };

      // Save ticket in MongoDB
      const result = await tickets.insertOne(ticket);

      return res.status(201).json({
        message: "Ticket created successfully.",
        ticketId: result.insertedId,
        status: ticket.status,
      });
    } catch (error) {
      console.error("Ticket creation failed:", error.name);

      return res.status(500).json({
        message: "Could not create ticket.",
      });
    }
  });
  // Get tickets belonging to the logged-in user
  router.get("/", protect, async (req, res) => {
    try {
      const userId = req.userId;

      // Validate authenticated user
      if (!userId || !ObjectId.isValid(userId)) {
        return res.status(401).json({
          message: "Unauthorized user.",
        });
      }

      // Pagination
      const page = Math.max(1, parseInt(req.query.page, 10) || 1);
      const limit = 10;
      const skip = (page - 1) * limit;

      // Only retrieve this user's tickets
      const filter = {
        ownerId: new ObjectId(userId),
      };

      const userTickets = await tickets
        .find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .toArray();

      const totalTickets = await tickets.countDocuments(filter);

      return res.status(200).json({
        success: true,
        totalTickets,
        currentPage: page,
        totalPages: Math.ceil(totalTickets / limit),
        tickets: userTickets,
      });
    } catch (error) {
      console.error("Fetch tickets error:", error.name);

      return res.status(500).json({
        message: "Unable to retrieve tickets.",
      });
    }
  });
  // Update ticket status
  router.patch("/:id/status", protect, async (req, res) => {
    try {
      const userId = req.userId;
      const ticketId = req.params.id;
      const { status } = req.body ?? {};

      // Validate authenticated user
      if (!userId || !ObjectId.isValid(userId)) {
        return res.status(401).json({
          message: "Unauthorized user.",
        });
      }

      // Validate ticket ID
      if (!ObjectId.isValid(ticketId)) {
        return res.status(400).json({
          message: "Invalid ticket ID.",
        });
      }

      // Allowed customer statuses
      if (!["Open", "Closed"].includes(status)) {
        return res.status(400).json({
          message: "Invalid status.",
        });
      }

      const filter = {
        _id: new ObjectId(ticketId),
        ownerId: new ObjectId(userId),
      };

      // Find the user's ticket
      const ticket = await tickets.findOne(filter);

      if (!ticket) {
        return res.status(404).json({
          message: "Ticket not found.",
        });
      }

      // Prevent unnecessary updates
      if (ticket.status === status) {
        return res.status(400).json({
          message: "Ticket already has this status.",
        });
      }

      // Only reopen closed or resolved tickets
      if (
        status === "Open" &&
        !["Closed", "Resolved"].includes(ticket.status)
      ) {
        return res.status(400).json({
          message: "This ticket cannot be reopened.",
        });
      }

      // Update ticket in MongoDB
      const result = await tickets.updateOne(
        { ...filter, status: ticket.status },
        {
          $set: {
            status,
            updatedAt: new Date(),
          },
        },
      );

      if (result.matchedCount === 0) {
        return res.status(409).json({
          message: "Ticket changed. Refresh and try again.",
        });
      }

      return res.status(200).json({
        success: true,
        message: "Ticket status updated successfully.",
        status,
      });
    } catch (error) {
      console.error("Update ticket error:", error.name);

      return res.status(500).json({
        message: "Unable to update ticket.",
      });
    }
  });
  // Admin dashboard summary
  router.get("/admin/summary", protect, adminOnly(db), async (req, res) => {
    try {
      const totalTickets = await tickets.countDocuments();

      const totalUsers = await db
        .collection("users")
        .countDocuments({ role: "user" });

      return res.status(200).json({
        success: true,
        message: "Welcome Admin",
        totalTickets,
        totalUsers,
      });
    } catch (error) {
      console.error("Admin summary error:", error.name);

      return res.status(500).json({
        message: "Unable to fetch dashboard summary.",
      });
    }
  });
  return router;
}

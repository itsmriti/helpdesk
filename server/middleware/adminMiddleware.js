import { ObjectId } from "mongodb";

export default function adminOnly(db) {
  return async (req, res, next) => {
    try {
      const userId = req.userId;

      // Validate authenticated user
      if (!userId || !ObjectId.isValid(userId)) {
        return res.status(401).json({
          message: "Authentication required.",
        });
      }

      // Get the user's role from MongoDB
      const user = await db.collection("users").findOne(
        { _id: new ObjectId(userId) },
        {
          projection: {
            role: 1,
          },
        },
      );

      // Check admin permission
      if (!user || user.role !== "admin") {
        return res.status(403).json({
          message: "Access denied. Admins only.",
        });
      }

      // Allow access
      next();
    } catch (error) {
      console.error("Admin authorization error:", error.name);

      return res.status(500).json({
        message: "Internal server error.",
      });
    }
  };
}

import jwt from "jsonwebtoken";

const secret = process.env.JWT_SECRET;

if (!secret || secret.length < 64) {
  throw new Error("JWT_SECRET is missing or too short.");
}

// Generate a JWT
export function generateToken(userId) {
  return jwt.sign({}, secret, {
    subject: userId.toString(),
    expiresIn: "15m",
    algorithm: "HS256",
    issuer: "smart-help-desk",
    audience: "smart-help-desk-api",
  });
}

// Verify a JWT
export function protect(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({
      message: "Authentication required.",
    });
  }

  const token = authHeader.slice(7);

  try {
    const decoded = jwt.verify(token, secret, {
      algorithms: ["HS256"],
      issuer: "smart-help-desk",
      audience: "smart-help-desk-api",
    });

    if (
      typeof decoded.sub !== "string" ||
      !/^[a-fA-F0-9]{24}$/.test(decoded.sub) ||
      typeof decoded.exp !== "number"
    ) {
      return res.status(401).json({
        message: "Invalid token.",
      });
    }

    req.userId = decoded.sub;

    next();
  } catch {
    return res.status(401).json({
      message: "Invalid or expired token.",
    });
  }
}

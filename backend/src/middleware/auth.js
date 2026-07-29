import jwt from "jsonwebtoken";

// Issues a short-lived token once the correct manage password is provided.
// This replaces a full login/accounts system since there's only one user (you).
export function login(req, res) {
  const { password } = req.body;

  if (!password || password !== process.env.MANAGE_PASSWORD) {
    return res.status(401).json({ message: "Incorrect password" });
  }

  const token = jwt.sign({ role: "manager" }, process.env.JWT_SECRET, {
    expiresIn: "12h",
  });

  res.json({ token });
}

// Protects all product-modifying routes. Expects "Authorization: Bearer <token>".
export function requireAuth(req, res, next) {
  const header = req.headers.authorization;
  const token = header && header.startsWith("Bearer ") ? header.split(" ")[1] : null;

  if (!token) {
    return res.status(401).json({ message: "Not authenticated" });
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    res.status(401).json({ message: "Session expired, please log in again" });
  }
}

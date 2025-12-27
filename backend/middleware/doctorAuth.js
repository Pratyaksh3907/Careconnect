// backend/middleware/doctorAuth.js
const jwt = require("jsonwebtoken");
const JWT_SECRET = process.env.JWT_SECRET || "change_this_secret";

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization || "";
  if (!authHeader) return res.status(401).json({ message: "No token provided" });

  const [scheme, token] = authHeader.split(" ");
  if (!/^Bearer$/i.test(scheme) || !token) return res.status(401).json({ message: "Invalid auth format" });

  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (decoded.role !== "doctor") return res.status(403).json({ message: "Access denied" });
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

module.exports = (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  // Only admin allowed
  if (req.user.email !== "admin@careconnect.com") {
    return res.status(403).json({ message: "Admin access denied" });
  }

  next();
};

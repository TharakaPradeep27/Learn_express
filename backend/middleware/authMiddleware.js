import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const header = req.headers["authorization"];

  if (!header) {
    return res.send("❌ No token provided");
  }

  // remove "Bearer "
  const token = header.split(" ")[1];

  jwt.verify(token, "secretkey", (err, decoded) => {
    if (err) {
      return res.send("❌ Invalid token");
    }

    req.user = decoded; // attach user info
    next();
  });
};

export const checkRole = (roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.send("❌ Access denied");
    }
    next();
  };
};
const jwt = require("jsonwebtoken");
const User = require("../model/User");
const secretKey = "secretKey";

const isAdmin = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    console.log(token, "token");
    if (!token) return res.status(401).json({ message: "No token provided" });
    const decodedToken = jwt.verify(token, secretKey);
    console.log(decodedToken);

    const user = await User.findById(decodedToken.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.role !== "admin") {
      return res.status(403).json({
        message: "Only admin can access this",
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ error: "Authentication failed try Again" });
  }
};

module.exports = isAdmin;

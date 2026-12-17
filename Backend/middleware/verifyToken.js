const jwt = require("jsonwebtoken");
const secretKey = "secretKey";

const verifyToken = async (req, res, next) => {
  try {
    const token = req.headers.authorization.split(" ")[1];
    console.log(token)
    const decodedToken = jwt.verify(token, secretKey);
    console.log(decodedToken)
    req.userData = { userId: decodedToken.id };
    next();
  } catch (error) {
    return res.status(401).json({ error: "Authentication failed try Again" });
  }
};

module.exports = verifyToken;

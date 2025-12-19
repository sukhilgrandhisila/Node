const jwt = require("jsonwebtoken");

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // 1️⃣ Check header exists
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Access token missing" });
  }

  // 2️⃣ Extract token
  const token = authHeader.split(" ")[1];

  try {
    // 3️⃣ Verify ACCESS token
    const decoded = jwt.verify(
      token,
      process.env.JWT_ACCESS_SECRET
    );

    // 4️⃣ Attach user info to request
    req.userId = decoded.userId;
    req.userRole = decoded.role

    next();
  } catch (err) {
    return res.status(401).json({
      message: "Access token invalid or expired"
    });
  }
};

module.exports = authMiddleware;

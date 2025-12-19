const rateLimit = require("express-rate-limit");

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5,                  // 5 attempts
  message: {
    status: "fail",
    message: "Too many attempts. Try again later."
  }
});

module.exports = { authLimiter };

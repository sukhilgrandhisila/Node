const express = require("express");
const {
  signup,
  login,
  refreshTokenHandler,
  logout
} = require("../controller/auth.controller");
const {
  signupSchema,
  loginSchema
} = require("../validators/auth.validator");
const validate = require("../middleware/validate")
const {authLimiter} = require("../middleware/rateLimit")

const router = express.Router();

router.post("/signup",authLimiter,validate(signupSchema), signup);
router.post("/login",authLimiter,validate(loginSchema), login);

// 🔁 refresh access token
router.post("/refresh", refreshTokenHandler);

// 🚪 logout (invalidate refresh token)
router.post("/logout", logout);

module.exports = router;

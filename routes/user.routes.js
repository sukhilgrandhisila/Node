const express = require("express");
const requireRole = require("../middleware/role.middleware")
const {
  getUser,
  getUsers,
  userCreate,
  userUpdate,
  userDelete
} = require("../controller/user.controller");

const router = express.Router();

const authMiddleware = require("../middleware/auth.middleware")

router.get("/",authMiddleware,requireRole("admin"), getUsers);
router.get("/:id", getUser);
router.post("/", userCreate);
router.put("/:id",authMiddleware, userUpdate);
router.delete("/:id",authMiddleware, userDelete);

module.exports = router;

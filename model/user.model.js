const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: true,
    unique: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"]
  },
  role: {
  type: String,
  enum: ["user", "admin"],
  default: "user"
}
,
  password: {
    type: String,
    required: true
  },
  refreshTokens: [String]
}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);

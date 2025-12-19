const AppError = require("../errors/AppError");

const errorHandler = (err, req, res, next) => {
  let error = err;

  // Default values
  error.statusCode = error.statusCode || 500;
  error.status = error.status || "error";

  // 🔴 Mongoose invalid ObjectId
  if (err.name === "CastError") {
    error = new AppError("Invalid ID format", 400);
  }

  // 🔴 Mongo duplicate key error
  if (err.code === 11000) {
    error = new AppError("Duplicate field value", 409);
  }

  // 🔴 JWT errors
  if (err.name === "JsonWebTokenError") {
    error = new AppError("Invalid token", 401);
  }

  if (err.name === "TokenExpiredError") {
    error = new AppError("Token expired", 401);
  }

  // ✅ Final response
  res.status(error.statusCode).json({
    status: error.status,
    message: error.message
  });
};

module.exports = errorHandler;

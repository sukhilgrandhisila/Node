const User = require("../model/user.model");

// --------------------
// GET ALL USERS
// --------------------
const getAllUsers = async () => {
  return await User.find();
};

// --------------------
// GET USER BY ID
// --------------------
const getUserById = async (id) => {
  return await User.findById(id);
};

// --------------------
// CREATE USER
// --------------------
const createUser = async (email, password) => {
  return await User.create({ email, password });
};

// --------------------
// UPDATE USER
// --------------------
const updateUser = async (id, data) => {
  return await User.findByIdAndUpdate(
    id,
    { $set: data },
    { new: true }
  );
};

// --------------------
// DELETE USER
// --------------------
const deleteUser = async (id) => {
  return await User.findByIdAndDelete(id);
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};

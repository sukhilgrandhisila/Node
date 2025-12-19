const {
  getUserById,
  getAllUsers,
  createUser,
  updateUser,
  deleteUser,
} = require("../service/user.service");
const AppError = require("../errors/AppError")

// --------------------
// GET ALL USERS
// --------------------
const getUsers = async (req, res) => {
  const users = await getAllUsers();
  res.json(users);
};

// --------------------
// GET USER BY ID
// --------------------
const getUser = async (req, res) => {
  const user = await getUserById(req.params.id); // ❌ no Number()
  if (!user) {
    throw new AppError("User not found",404)
  }
  res.json(user);
};

// --------------------
// CREATE USER
// --------------------
const userCreate = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError("All fields are Required",400)
  }

  const user = await createUser(email, password);
  res.status(201).json(user);
};

// --------------------
// UPDATE USER
// --------------------
const userUpdate = async (req, res) => {
  const user = await updateUser(req.params.id, req.body);

  if (!user) {
    throw new AppError("User not found",404)
  }

  res.json(user);
};

// --------------------
// DELETE USER
// --------------------
const userDelete = async (req, res) => {
  const user = await deleteUser(req.params.id);

  if (!user) {
    throw new AppError("User not found",404)
  }

  res.json(user);
};

module.exports = {
  getUser,
  getUsers,
  userCreate,
  userUpdate,
  userDelete
};

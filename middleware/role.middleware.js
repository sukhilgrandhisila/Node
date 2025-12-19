const requireRole = (role) => {
  return (req, res, next) => {
    if (req.userRole !== role) {
        console.log(req.userRole)
      return res.status(403).json({ message: "Forbidden" });
      
    }
    next();
  };
};

module.exports = requireRole
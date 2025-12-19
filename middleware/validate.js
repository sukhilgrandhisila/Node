const AppError = require("../errors/AppError");

const validate = (schema) => {
  return (req, res, next) => {
    try {
      schema.parse({
        body: req.body,
        params: req.params,
        query: req.query
      });
      next();
    } catch (err) {
      const message = err.issues
        .map((e) => e.message)
        .join(", ");

      next(new AppError(message, 400));
    }
  };
};

module.exports = validate;

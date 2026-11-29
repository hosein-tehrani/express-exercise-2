const { validationResult } = require("express-validator");

const checkValidation = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    const obj = {};

    errors.array().forEach((err) => {
      obj[err.path] = err.msg;
    });

    return next({
      status: 400,
      message: "Validation Error",
      error: obj,
    });
  }

  next();
};

module.exports = { checkValidation };

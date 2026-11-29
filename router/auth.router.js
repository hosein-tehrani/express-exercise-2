const { Router } = require("express");
const { registerValidator, authValidator } = require("../validators/auth.validator");
const { checkValidation } = require("../middleware/validator");
const router = Router();

router.post(
  "/login",
  authValidator(),
  checkValidation,
  async (req, res, next) => {
    res.send(req.body);
  },
);
router.post(
  "/register",
  registerValidator(),
  checkValidation,
  async (req, res, next) => {
    res.send(req.body);
  },
);

module.exports = router;

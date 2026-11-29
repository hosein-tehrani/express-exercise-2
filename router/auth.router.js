const { Router } = require("express");
const {
  registerValidator,
  authValidator,
} = require("../validators/auth.validator");
const { checkValidation } = require("../middleware/validator");
const { loginUser, registerUser } = require("../controller/user.controller");
const router = Router();

router.post("/login", authValidator(), checkValidation, loginUser);
router.post("/register", registerValidator(), checkValidation, registerUser);

module.exports = router;

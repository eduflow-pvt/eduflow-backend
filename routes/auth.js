var express = require("express");
var router = express.Router();
const {
  loginValidationRules, accountActivation, forgotPasswordValidationRules, resetPasswordValidationRules
} = require("../app/_validators/validation-rules/auth/auth-validation-rules");
const { activateAccount, login, forgotPassword, resetPassword } = require('../app/_api/controllers/authController');

const { validate } = require("../app/_validators/validator");

//verify token
router.patch("/verify/:token", accountActivation(), validate, activateAccount);

/* GET users listing. */
router.post("/login", loginValidationRules(), validate, login);
router.post("/forgot-password", forgotPasswordValidationRules(), validate, forgotPassword);
router.post("/reset-password", resetPasswordValidationRules(), validate, resetPassword)

module.exports = router;

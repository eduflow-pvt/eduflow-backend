const { body } = require("express-validator");
const { loginUserRoles } = require("../../../constants/user");

const loginValidationRules = () => {
  return [
    // username must be an email
    body("username").exists().notEmpty().withMessage("Username is invalid."),
    // password must be at least 5 chars long
    body("password")
      .isLength({ min: 6 })
      .withMessage("Password must be 6 characters long."),
    body("role")
      .exists()
      .notEmpty()
      .isIn(loginUserRoles)
      .withMessage(
        `Role must be one of the following values: ${loginUserRoles}`
      ),
  ];
};
const accountActivation = () => {
  return [
    body("password").exists().notEmpty().isLength({ min: 6 }),
    body("confirmPassword")
      .exists()
      .notEmpty()
      .isLength({ min: 6 })
      .custom((value, { req, loc, path }) => {
        if (value !== req.body.password) {
          throw new Error("Passwords don't match");
        } else {
          return value;
        }
      }),
  ];
};
const forgotPasswordValidationRules = () => {
  return [
    body("username").exists().notEmpty().withMessage("Invalid username."),
  ];
};
const resetPasswordValidationRules = () => {
  return [
    body("username").exists().notEmpty().withMessage("Invalid username."),
    body("otp")
      .exists()
      .notEmpty()
      .isLength({ min: 4, max: 4 })
      .withMessage("OTP is invalid."),
    body("password").exists().notEmpty().isLength({ min: 6 }),
    body("confirmPassword")
      .exists()
      .notEmpty()
      .isLength({ min: 6 })
      .custom((value, { req, loc, path }) => {
        if (value !== req.body.password) {
          throw new Error("Passwords don't match");
        } else {
          return value;
        }
      }),
  ];
};

module.exports = {
  loginValidationRules,
  accountActivation,
  forgotPasswordValidationRules,
  resetPasswordValidationRules,
};

const authService = require("../services/authServices");
const { userTransformer } = require("../../transformers/userTransfomer");
const {} = require("../../transformers/commonTransformer");
const { commonTransformer } = require("../../transformers/commonTransformer");
module.exports = {
  activateAccount: async (req, res) => {
    const user = await authService.activateAccount(req, res);
    if (user.error) {
      return res.error(user.errorBody);
    }
    if (user) {
      return res.success({
        code: 200,
        message: "Account Activated",
        data: null,
      });
    }
    return res.error({ code: 500 });
  },
  login: async (req, res, next) => {
    // const user = await authService.login(req.body);
    // if (user.error) {
    //     return res.error(user.errorBody)
    // }
    // if (user) {
    //     return res.success({ code: 200, message: 'LoggedIn successfully', data: userTransformer(user) });
    // }
    // return res.error({ code: 500 })

    try {
      //check the admin pa
      const user = await authService.login(req.body);
      if (user) {
        return res.success({
          code: 200,
          message: "LoggedIn successfully",
          data: userTransformer(user),
        });
      }
    } catch (err) {
      next(err);
    }
  },
  forgotPassword: async (req, res, next) => {
    // const response = await authService.forgotPassword(req.body);
    // if (response.error) {
    //   return res.error(response.errorBody);
    // } else if (response) {
    //   return res.success({
    //     code: 200,
    //     message: "Otp sent successfully",
    //     data: null,
    //   });
    // }
    // return res.error({ code: 500 });
    try {
      //check the admin pa
      const otp = await authService.forgotPassword(req.body);
      if (otp) {
        return res.success({
          code: 200,
          message: "OTP Sent successfully",
          data: null,
        });
      }
    } catch (err) {
      next(err);
    }
  },

  resetPassword: async (req, res, next) => {
    // const response = await authService.resetPassword(req.body);
    // if (response.error) {
    //   return res.error(response.errorBody);
    // } else if (response) {
    //   return res.success({
    //     code: 200,
    //     message: "Password reset successfully",
    //     data: null,
    //   });
    // }
    // return res.error({ code: 500 });
    try {
      //check the admin pa
      const resetPassword = await authService.resetPassword(req.body);
      if (resetPassword) {
        return res.success({
          code: 200,
          message: "Password reset successfully",
          data: null,
        });
      }
    } catch (err) {
      next(err);
    }
  },
};

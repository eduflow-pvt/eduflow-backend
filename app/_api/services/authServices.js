const {
  User,
  VerificationToken,
  School,
  Class,
  Section,
  ClassSection,
  Otp,
} = require("../../../models");
const BaseRepository = require("../repositories/baseRepository");
const UserRepository = require("../repositories/userRepository");
const {
  hashPassword,
  validatePassword,
} = require("../../utilities/helpers.util");
const {
  sendForgotPasswordEmail,
  sendPasswordResetSuccessfulEmail,
} = require("../../_services/mail/sendMail");
const jwt = require("jsonwebtoken");
const {
  sendOneTimePassword,
  verifyOneTimePassword,
} = require("../../_services/msg91");
const UnprocessableEntityError = require("../../errors/unprocessableEntityError");
const NotFoundError = require("../../errors/notFoundError");
const BadRequestError = require("../../errors/badRequestError");
const UnauthorizedError = require("../../errors/unauthorizedError");
const { getRoleName } = require("../../constants/roles");
const moment = require("moment");
var otpGenerator = require("otp-generator");

const verificationToken = new BaseRepository(VerificationToken);
const userRepository = new UserRepository(User);
const schoolRepository = new BaseRepository(School);
const otpRepository = new BaseRepository(Otp);
const classRepository = new BaseRepository(Class);
const sectionRepository = new BaseRepository(Section);
const classSectionRepository = new BaseRepository(ClassSection);

async function getClassAndSection(classSectionId) {
  const classAndSection = await classSectionRepository.findByPk(classSectionId);
  const classDetails = await classRepository.findByPk(classAndSection.classId);
  const sectionDetails = await sectionRepository.findByPk(
    classAndSection.sectionId
  );
  if (classDetails && sectionDetails) {
    return {
      class: { id: classDetails.uuid, name: classDetails.name },
      section: { id: sectionDetails.uuid, name: sectionDetails.name },
      classSection:{id:classAndSection.uuid}
    };
  }
}
module.exports = {
  activateAccount: async (req, res) => {
    //find the token
    let condition = { token: req.params.token };
    const { password, confirmPassword } = req.body;
    const token = await verificationToken.findByCondition(condition);
    if (token) {
      //find the token related to the user
      const userId = token.userId;
      const user = await userRepository.findByPk(userId);
      const hashedPassword = hashPassword(password);
      user.password = hashedPassword; //set password
      user.isActive = true; //activate user
      const updatedUser = await userRepository.update(user, user.uuid);
      return updatedUser;
    } else {
      return {
        error: true,
        errorBody: {
          code: 400,
          message: "Unauthorized",
          errors: ["Invalid Token"],
        },
      };
    }
  },
  login: async (loginDetails) => {
    //call user controller
    let user;
    const role = loginDetails.role;

    user =
      role === "student"
        ? await userRepository.findByCondition({
            registrationNo: loginDetails.username,
          })
        : await userRepository.findByCondition({
            email: loginDetails.username,
          });

    //find the role of the user

    if (!user) {
      throw new UnauthorizedError(["Invalid username or password"]);
    } else if (!user.isActive) {
      throw new UnauthorizedError([
        "Account is disabled. Please contact Admin",
      ]);
    }
    const isPasswordValid = validatePassword(
      loginDetails.password,
      user.password
    );
    if (!isPasswordValid) {
      throw new UnauthorizedError(["Invalid username or password"]);
    }
    //User's password is valid. now generate a token for the user
    const token = jwt.sign(
      {
        id: user.id,
        roleId: user.roleId,
        schoolId: user.schoolId,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: 86400, // expires in 24 hours
      }
    );
    if (user.roleId) {
      const userRole = getRoleName[user.roleId];
      user.role = userRole;
    }
    if (user.classSectionId) {
      const classSection = await getClassAndSection(user.classSectionId);
      if (classSection) {
        user.classAndSection = classSection;
      }
    }
    if (user.schoolId) {
      const school = await schoolRepository.findByPk(user.schoolId);
      user.school = school;
      delete user.school.id;
    }

    user.token = token;
    return user;
  },
  forgotPassword: async (details) => {
    const user =
      (await userRepository.findByCondition({
        email: details.username,
      })) ||
      (await userRepository.findByCondition({
        registrationNo: details.username,
      }));
    if (!user) {
      throw new BadRequestError(["Invalid username"]);
    }
    details.email = user.email;
    const newOtp = otpGenerator.generate(4, {
      upperCase: false,
      specialChars: false,
      alphabets: false,
      digits: true,
    });
    const otpDetails = {
      email: user.email,
      otp: newOtp,
    };
    const otpCreated = await otpRepository.upsert(otpDetails);
    await sendForgotPasswordEmail(user, otpCreated.otp);
    return otpCreated;

    // const sendOtpResponse = await sendOneTimePassword(details);
    // if (sendOtpResponse.type == "error") {
    //   return {
    //     error: true,
    //     errorBody: {
    //       code: 500,
    //       message: sendOtpResponse.message,
    //       errors: null,
    //     },
    //   };
    // } else if (sendOtpResponse.type == "success") {
    //   return sendOtpResponse;
    // }
  },
  resetPassword: async (details) => {
    const user =
      (await userRepository.findByCondition({
        email: details.username,
      })) ||
      (await userRepository.findByCondition({
        registrationNo: details.username,
      }));
    if (!user) {
      throw new BadRequestError(["Invalid username"]);
    }
    if (user && !user.isActive) {
      throw new UnauthorizedError([
        "Account is not active.Please contact Admin.",
      ]);
    }
    details.email = user.email;
    // const verifyOtpResponse = await verifyOneTimePassword(details);
    // if (verifyOtpResponse.type == "error") {
    //   return {
    //     error: true,
    //     errorBody: {
    //       code: 500,
    //       message: verifyOtpResponse.message,
    //       errors: null,
    //     },
    //   };
    // } else if (verifyOtpResponse.type == "success") {
    //   //reset the user password now
    //   if (!user.isActive) {
    //     return {
    //       error: true,
    //       errorBody: {
    //         code: 401,
    //         message: "Unauthorized",
    //         errors: ["Account is not active. Please contact School Admin"],
    //       },
    //     };
    //   }
    //   const hashedPassword = hashPassword(details.password);
    //   user.password = hashedPassword;
    //   const updatedUser = await userRepository.updateUser(user);
    //   if (!updatedUser) {
    //     return {
    //       error: true,
    //       errorBody: {
    //         code: 500,
    //         message: "Could not update user",
    //         errors: null,
    //       },
    //     };
    //   }
    //   return verifyOtpResponse;
    // }

    //firstly verify the otp
    let otpFound = await otpRepository.findByCondition({
      email: user.email,
    });
    if (!otpFound) {
      throw new BadRequestError(["Please generate an OTP first"]);
    } else {
      let currentTime = moment().hours();
      let otpTime = moment(otpFound.updatedAt).hours();
      let timeDifference = currentTime - otpTime;
      var isLessThan1Hour = timeDifference <= 1;
      if (details.otp != otpFound.otp) {
        throw new UnauthorizedError(["Otp entered is wrong"]);
      } else if (!isLessThan1Hour) {
        throw new UnauthorizedError(["Otp has been expired"]);
      } else {
        //everything is good, change the password
        const hashedPassword = hashPassword(details.password);
        user.password = hashedPassword;
        const updatedUser = await userRepository.updateUser(user);
        if (updatedUser) {
          //destroy otp
          const updatedOtp = await otpRepository.destroy({
            email: details.email,
          });
          if (updatedOtp == 1) {
            await sendPasswordResetSuccessfulEmail(user);

            return true;
          }
          return false;
        }
      }
    }
  },
};

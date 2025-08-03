const crypto = require("crypto");
const bcrypt = require("bcrypt");
// import moment = require('moment');

module.exports = {
  secureToken: (strength = 25) => {
    return crypto.randomBytes(strength).toString("hex");
  },
  hashPassword: (password) => {
    return bcrypt.hashSync(password, 10);
  },
  validatePassword: (enteredPassword, originalPassword) => {
    return bcrypt.compareSync(enteredPassword, originalPassword);
  },
  generateRegistrationNo: (schoolName, className, sectionName, admissionNo) => {
    let shortCutName = schoolName
      .split(" ")
      .map((item) => item[0].toUpperCase())
      .join("");      
      const classPrefix=className?className[0]:'T';
      const sectionPrefix=sectionName?sectionName[0]:'Z';
    const registrationNo =
      shortCutName + classPrefix + sectionPrefix + admissionNo;
    return registrationNo;
  },
};

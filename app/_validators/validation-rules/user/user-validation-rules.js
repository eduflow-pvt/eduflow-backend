const { body } = require("express-validator");
const { genders, createUserRoles } = require('../../../constants/user')
const { sections, classes } = require('../../../constants/schools')

const addUserValidationRules = () => {
    var validDateRegEx = /^\d{4}-\d{2}-\d{2}$/;
    return [
        body("name").exists().notEmpty(),
        body("email").exists().notEmpty().isEmail(),
        body("class").optional().isIn(classes).withMessage(`Class must be one of the following values: ${classes}`),
        body("section").optional().isIn(sections).withMessage(`Sections must be one of the following values: ${sections}`),
        // body("address").exists().notEmpty(),
        body("mobile").exists().isLength({ min: 10 }).notEmpty(),
        body("fatherName").exists().notEmpty(),
        body("motherName").exists().notEmpty(),
        body("gender").exists().notEmpty().isIn(genders).withMessage(`Gender must be one of the following values: male,female,others`),
        body("fatherOccupation").exists().notEmpty(),
        body("fatherMobile").exists().isLength({ min: 10 }).notEmpty(),
        body("alternateMobile").exists().isLength({ min: 10 }).notEmpty(),
        body("admissionNo").exists().notEmpty().isInt(),
        body("dob").exists().notEmpty().custom((value, { req, loc, path }) => {
            if (!value.match(validDateRegEx)) {
                throw new Error("Date format should be YYYY-MM-DD");
            } else {
                return value;
            }
        }),
        // body("registrationNo").exists().notEmpty(),
        body("subject").optional().exists().notEmpty(),
        body("correspondenceAddress").optional().exists().notEmpty(),
        body("permanentAddress").optional().exists().notEmpty(),
        body("isHosteler").exists().notEmpty().isBoolean(),
        body("role").exists().notEmpty().isIn(createUserRoles).withMessage(`Role must be one the following values: student,teacher`),
    ];
};
module.exports = {
    addUserValidationRules
};

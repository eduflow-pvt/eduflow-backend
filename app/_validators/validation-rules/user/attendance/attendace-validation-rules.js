const { body, param } = require("express-validator");
const { attendanceStatuses } = require('../../../../constants/user')

const attendanceValidationRules = () => {
    var validDateRegEx = /^\d{4}-\d{2}-\d{2}$/;
    return [
        body("status").exists().notEmpty().isIn(attendanceStatuses).withMessage(`Status must be one of the following values: ${attendanceStatuses}`),
        body("date").exists().notEmpty().custom((value, { req, loc, path }) => {
            if (!value.match(validDateRegEx)) {
                throw new Error("Date format should be YYYY-MM-DD");
            } else {
                return value;
            }
        }),
        body("userId").isUUID().withMessage('Not a valid user ID'),
    ];
};

const updateAttendanceValidationRules = () => {
    return [
        body("status").exists().notEmpty().isIn(attendanceStatuses).withMessage(`Status must be one of the following values: ${attendanceStatuses}`),
        param("id").isUUID().withMessage('Not a valid Attendance id'),
    ];
};

const getAttendanceOfAUserValidationRules = () => {
    return [
        param("id").isUUID().withMessage('Not a valid student id'),
    ];
};

module.exports = {
    attendanceValidationRules,
    updateAttendanceValidationRules,
    getAttendanceOfAUserValidationRules
};

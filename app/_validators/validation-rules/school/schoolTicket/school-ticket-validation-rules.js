const { body, param } = require("express-validator");
const { v4: uuidv4 } = require('uuid');
const { ticketStatuses } = require('../../../../constants/ticket')

const createSchoolTicketValidationRules = () => {
    var validDateRegEx = /^\d{4}-\d{2}-\d{2}$/;
    return [
        body("subject").exists().notEmpty(),
        body("topic").exists().notEmpty(),
        body("problem").exists().notEmpty(),
        body("date").exists().notEmpty().custom((value, { req, loc, path }) => {
            if (!value.match(validDateRegEx)) {
                throw new Error("Date format should be YYYY-MM-DD");
            } else {
                return value;
            }
        }),

    ];
};
const updateSchoolTicketValidationRules = () => {
    return [
        body("status").exists().notEmpty().isIn(ticketStatuses).withMessage(`Status must be one of the following values: ${ticketStatuses}`),
        param("uuid").isUUID().withMessage('Not a valid School ID'),
    ];
};

module.exports = {
    createSchoolTicketValidationRules,
    updateSchoolTicketValidationRules
};

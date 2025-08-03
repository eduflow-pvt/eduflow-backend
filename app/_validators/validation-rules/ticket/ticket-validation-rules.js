const { body, param } = require("express-validator");
const { v4: uuidv4 } = require('uuid');
const { ticketStatuses } = require('../../../constants/ticket')

const createTicketValidationRules = () => {
    return [
        body("category").exists().notEmpty(),
        body("subject").exists().notEmpty(),
        body("content").exists().notEmpty(),
    ];
};
const updateTicketValidationRules = () => {
    return [
        body("status").exists().notEmpty().isIn(ticketStatuses),
        param("id").isUUID().withMessage('Not a valid Ticket ID'),
    ];
};

module.exports = {
    createTicketValidationRules,
    updateTicketValidationRules
};

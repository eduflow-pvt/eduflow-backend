
const { body,param } = require("express-validator");
const { ticketStatuses ,updateTicketStatuses} = require('../../../../constants/ticket')
  
const createLeavesValidationRules = () => {
  return [
      body("reason").exists().notEmpty(),
      body("comment").exists().notEmpty(),
      body("startDate")
      .exists()
      .notEmpty()
      .isISO8601()
      .isAfter()
      .withMessage("startTime is invalid."),
    body("endDate")
      .exists()
      .notEmpty()
      .isISO8601()
      .isAfter()
      .withMessage("endTime is invalid."),
      
  ];
};

const updateLeavesValidationRules = () => {
  return [
      body("status").exists().notEmpty().isIn(updateTicketStatuses).withMessage(`Status must be one of the following values: ${updateTicketStatuses}`),
      param("id").isUUID().withMessage('Not a valid Leave ID'),
  ];
};

module.exports = {
  createLeavesValidationRules,
  updateLeavesValidationRules
};

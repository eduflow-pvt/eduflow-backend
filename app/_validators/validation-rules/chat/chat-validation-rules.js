const { body, param, query } = require("express-validator");
const { v4: uuidv4 } = require("uuid");
const {
  sections,
  classes,
  
} = require("../../../constants/schools");

const addMessageValidationRules = () => {
  return [
    body("text").exists().notEmpty(),
    body("classSectionId").exists().isUUID().notEmpty(),
  ];
};


const getMessagesValidationRules = () => {
  return [
    query("classSectionId")
      .exists()
      .notEmpty()
      .withMessage(`classSectionId is invalid`),
    // query("page")
    //   .optional()
    //   .exists()
    //   .notEmpty()
     
    //   .withMessage(`page must be one of the following values: ${sections}`),
    // query("limit")
    //   .optional()
    //   .exists()
    //   .notEmpty()
    //   .withMessage("limit is invalid."),
  ];
};


module.exports = {
  addMessageValidationRules,
  getMessagesValidationRules
};

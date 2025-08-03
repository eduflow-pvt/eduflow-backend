const { body, param, query } = require("express-validator");
const { v4: uuidv4 } = require('uuid');
const { testTypes } = require('../../../constants/test')
const {
  sections,
  classes,
} = require("../../../constants/schools");

const createTestValidationRules = () => {
  return [
    body("type").exists().notEmpty().isIn(testTypes).withMessage(`Type must be one of the following values: ${testTypes}`),
    body("name").exists().notEmpty(),
    body("date").exists().notEmpty().isISO8601().isAfter().withMessage('Not a valid Date'),
    body("class")
      .exists()
      .notEmpty()
      .isIn(classes)
      .withMessage(`Class must be one of the following values: ${classes}`),
    body("section")
      .exists()
      .notEmpty()
      .isIn(sections)
      .withMessage(`Sections must be one of the following values: ${sections}`),
  ];
};

const getTestsValidationRules = () => {
  return [
    query("class")
      .optional()
      .exists()
      .notEmpty()
      .isIn(classes)
      .withMessage(`Class must be one of the following values: ${classes}`),
    query("section")
      .optional()
      .exists()
      .notEmpty()
      .isIn(sections)
      .withMessage(`Sections must be one of the following values: ${sections}`),

  ];
};

const addMarksValidationRules = () => {
  return [
    body("marks")
      .exists()
      .notEmpty()
      .isArray()
      .custom((value, { req, loc, path }) => {
        if (typeof value == "string") {
          //for single images
          throw new Error("Some error occurred.");
        } else if (value.length >= 1) {
          value.forEach((v) => {
            
            if(!v.subject){
              throw new Error('Subject is required.')
            }
            else if(!v.examType){
              throw new Error('examType is required.')
            }
            else if(v.examType && (v.examType!='WRITTEN' && v.examType!='PRACTICAL')){
                const examTypes=['WRITTEN','PRACTICAL']
                throw new Error(`Invalid exam Type. Must be one of the following : [${examTypes}]`)  
            }
            else if(!v.obtainedMarks){
              throw new Error('Obtained marks is required.')
            }
            else if(!v.totalMarks){
              throw new Error('totalMarks is required')
            }
            else if(v.obtainedMarks>v.totalMarks){
              throw new Error('totalMark can not be greater than obtained mark')
            }
          });
          return value;
        }
      }),

    body("studentId")
      .exists()
      .notEmpty()
      .isUUID().withMessage('Not a valid student ID'),
      param("uuid")
      .exists()
      .notEmpty()
      .isUUID().withMessage('Not a valid test ID'),
    
  ];
};

const getMarksValidationRules = () => {
  return [
    query("studentId")
      .exists()
      .notEmpty()
      .isUUID().withMessage('Not a valid student ID'),
      param("uuid")
      .exists()
      .notEmpty()
      .isUUID().withMessage('Not a valid test ID'),
  ];
  
};

module.exports = {
  createTestValidationRules, getTestsValidationRules,addMarksValidationRules,getMarksValidationRules
};

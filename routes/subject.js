var express = require("express");
var router = express.Router();
const { createSubject, getAllSubjects } = require('../app/_api/controllers/subjectController');
const { validate } = require("../app/_validators/validator");
const {
    createSubjectValidationRules,
} = require("../app/_validators/validation-rules/subect/subject-validation-rules");


/* GET users listing. */
router.get("/", getAllSubjects);
router.post("/", createSubjectValidationRules(), validate, createSubject);

module.exports = router;

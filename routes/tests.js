var express = require("express");
var router = express.Router();
const {
  createTest, getAllTests, addTestMarks,getTestMarks
} = require('../app/_api/controllers/testController');
const {
  createTestValidationRules,getTestsValidationRules,addMarksValidationRules,getMarksValidationRules
} = require("../app/_validators/validation-rules/test/test-validation-rules");
const { validate } = require("../app/_validators/validator");
const permit = require("../app/_middlewares/permissions/permission"); // middleware for checking if user's role is permitted to make request

router.post('/', permit("teacher", "admin"), createTestValidationRules(), validate, createTest)
router.get('/', permit("teacher", "admin"), getTestsValidationRules(), validate, getAllTests)
//add marks
router.post('/:uuid',permit('teacher',"admin"),addMarksValidationRules(),validate,addTestMarks)
router.get('/:uuid',permit('teacher',"admin","student"),getMarksValidationRules(),validate,getTestMarks)

module.exports = router;

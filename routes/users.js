var express = require("express");
var router = express.Router();
const { validate } = require("../app/_validators/validator");
const permit = require("../app/_middlewares/permissions/permission"); // middleware for checking if user's role is permitted to make request
const { createUser, createAttendance, updateAttendance, importUsers,applyForLeave,updateLeaveStatus,getLeaves,getAttendanceOfAUser } = require('../app/_api/controllers/userController');
const { addUserValidationRules } = require('../app/_validators/validation-rules/user/user-validation-rules')
const { createLeavesValidationRules,updateLeavesValidationRules } = require('../app/_validators/validation-rules/user/leaves/leaves-validation-rules')

const { attendanceValidationRules,updateAttendanceValidationRules,getAttendanceOfAUserValidationRules } = require('../app/_validators/validation-rules/user/attendance/attendace-validation-rules')
const userCsvUpload = require('../app/_services/fileUpload/userCsvUpload')

/* GET users listing. */
router.get("/", function (req, res, next) {
  res.send("respond with a resource");
});

router.get('/:id/attendance', getAttendanceOfAUserValidationRules(),validate, getAttendanceOfAUser)

router.post("/", permit("admin"), addUserValidationRules(), validate, createUser);

//attendance Module for user
router.post('/attendance', permit("teacher","admin"), attendanceValidationRules(), validate, createAttendance)
router.patch('/attendance/:id', permit("teacher","admin"), updateAttendanceValidationRules(), validate, updateAttendance)
// router.post('/attendance/teacher/:id', permit("superAdmin"), attendanceValidationRules(), validate, createTeacherAttendance)
// router.patch('/attendance/teacher/:id', permit("superAdmin"), attendanceValidationRules(), validate, updateTeacherAttendance)


//apply for a leave
router.post('/leaves', permit("student","teacher"), createLeavesValidationRules(), validate, applyForLeave)
router.patch('/leaves/:id', permit("admin","teacher"), updateLeavesValidationRules(), validate, updateLeaveStatus)
router.get('/leaves', permit("student","teacher"), getLeaves)





router.post('/import', permit("admin"), userCsvUpload("userCsvs").single('file'), importUsers)
module.exports = router;

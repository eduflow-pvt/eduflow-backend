var express = require("express");
var router = express.Router();
const { uploadSchoolImage, uploadAcademicCalendar, uploadSchoolCircular, uploadSchoolGallery,uploadSchoolEresource } = require('../app/_api/controllers/uploadController');
const { validate } = require("../app/_validators/validator");
const permit = require("../app/_middlewares/permissions/permission"); // middleware for checking if user's role is permitted to make request
const upload = require('../app/_services/fileUpload/fileUpload')
/* GET users listing. */
router.post("/schoolImage", permit("superAdmin"), upload.single('schoolImage'), uploadSchoolImage);
router.patch("/academiccalendar", permit("admin"), upload.single('academicCalendar'), uploadAcademicCalendar);
router.post("/circular", permit("admin"), upload.single('circular'), uploadSchoolCircular);
//school gallery upload
router.post("/gallery", permit("admin"), upload.array('files', 20), uploadSchoolGallery)

router.post("/e-resource",permit('admin'),upload.single('e-resource'),uploadSchoolEresource)
module.exports = router;

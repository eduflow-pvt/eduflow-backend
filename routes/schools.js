var express = require("express");
var router = express.Router();
const {
    getAllSchools,
    createSchool,
    getSchoolById,
    updateSchoolById,
    getSchooolBySchoolCode,
    addCircular,
    updateCircular,
    deleteCircular,
    getCirculars,
    getAllClasses,
    createClass,
    createTimeTable,
    getTimeTable,
    uploadGalleryImages,
    getGalleryImages,
    addSchoolEvents,
    getSchoolEvents,
    updateSchoolEvents,
    deleteSchoolEvents,
    createSchoolTicket,
    updateSchoolTicket,
    addSchoolEResources,
    getSchoolEResources
} = require('../app/_api/controllers/schoolController');
const {
    addSchoolValidationRules,
    updateSchoolValidationRules,
    addCircularValidationRule,
    addClassValidationRule,
    addTimeTableValidationRules,
    getTimeTableValidationRules,
    addGalleryImagesValidationRules,
    addEventsValidationRules,
    getEventsValidationRules,
    addEresourceValidationRules,
    getEresourcesValidationRules
} = require("../app/_validators/validation-rules/school/school-validation-rules");
const { createSchoolTicketValidationRules, updateSchoolTicketValidationRules } = require("../app/_validators/validation-rules/school/schoolTicket/school-ticket-validation-rules")
const { validate } = require("../app/_validators/validator");
const permit = require("../app/_middlewares/permissions/permission"); // middleware for checking if user's role is permitted to make request


/* GET All school listing. */
router.get("/", permit("superAdmin"), getAllSchools);
//get school details by id

router.get("/:uuid", permit("superAdmin"), getSchoolById);
router.get("/schoolcode/:schoolCode", getSchooolBySchoolCode);


//create school
router.post('/', permit("superAdmin"), addSchoolValidationRules(), validate, createSchool)
//update school details by id
router.put('/:id', permit("superAdmin"), updateSchoolValidationRules(), validate, updateSchoolById)

//circulars
router.post('/:uuid/circulars', permit("admin"), addCircularValidationRule(), validate, addCircular)
router.get('/:uuid/circulars', permit("admin", "superAdmin", "student", "teacher"), getCirculars)
router.patch('/:uuid/circulars/:circularId', permit("admin"), addCircularValidationRule(), validate, updateCircular)
router.delete('/:uuid/circulars/:circularId', permit("admin"), addCircularValidationRule(), validate, deleteCircular)

//get and add classes and sections of a school
router.get('/:uuid/classes', permit("admin", "superAdmin","teacher"), getAllClasses)
router.post('/:uuid/classes', permit("admin"), addClassValidationRule(), validate, createClass)

//add timeTable for a classSection in a school
router.post('/:uuid/timetables', permit("admin"), addTimeTableValidationRules(), validate, createTimeTable)
router.get('/:uuid/timetables', permit("admin", "student", "teacher"), getTimeTableValidationRules(), validate, getTimeTable)



//gallery for a school
router.post('/:uuid/gallery', permit("admin"), addGalleryImagesValidationRules(), validate, uploadGalleryImages)
router.get('/:uuid/gallery', permit("student", "teacher", "admin",), getGalleryImages)

//add events for a school and fetch events for a school
router.post('/:uuid/events', permit("admin"), addEventsValidationRules(), validate, addSchoolEvents)
router.get('/:uuid/events', permit("admin", "teacher", "student"), getEventsValidationRules(), validate, getSchoolEvents)
router.patch('/:uuid/events/:eventId', permit("admin"), addEventsValidationRules(), validate, updateSchoolEvents)
router.delete('/:uuid/events/:eventId', permit("admin"), deleteSchoolEvents)

router.post('/:uuid/tickets', permit("teacher", "student"), createSchoolTicketValidationRules(), validate, createSchoolTicket)
// router.get('/:uuid/tickets', permit("teacher", "student", "admin"), getTimeTableValidationRules(), validate, updateSchoolTicket)
router.patch("/:uuid/tickets/:ticketId", permit("admin"), updateSchoolTicketValidationRules(), validate, updateSchoolTicket);


//school e-resources
router.post('/:uuid/e-resources',permit('admin','teacher'),addEresourceValidationRules(),validate, addSchoolEResources)
router.get('/:uuid/e-resources',permit('admin','student','teacher'),getEresourcesValidationRules(),validate, getSchoolEResources)

module.exports = router;

var express = require("express");
var router = express.Router();
const { getAllRoles } = require('../app/_api/controllers/roleController');

const permit = require("../app/_middlewares/permissions/permission"); // middleware for checking if user's role is permitted to make request

/* GET users listing. */
router.get("/", permit("student"), getAllRoles);

module.exports = router;

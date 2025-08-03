var express = require("express");
var router = express.Router();
const { getAllMessages,createMessage } = require('../app/_api/controllers/chatController');

const permit = require("../app/_middlewares/permissions/permission"); // middleware for checking if user's role is permitted to make request
const {
 addMessageValidationRules,getMessagesValidationRules
} = require("../app/_validators/validation-rules/chat/chat-validation-rules");
const { validate } = require("../app/_validators/validator");

/* GET all messages of a chat */
router.get("/", permit("student","admin","teacher"),getMessagesValidationRules(),validate, getAllMessages);



/* create message of a chat */
router.post("/", permit("student","admin","teacher"),addMessageValidationRules(),validate, createMessage);


module.exports = router;

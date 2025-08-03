var express = require("express");
var router = express.Router();
const { getAllTickets } = require('../app/_api/controllers/ticketController');
const { validate } = require("../app/_validators/validator");
const {
    createTicketValidationRules, updateTicketValidationRules
} = require("../app/_validators/validation-rules/ticket/ticket-validation-rules");
const { createTicket, updateTicket } = require('../app/_api/controllers/ticketController');


/* GET users listing. */
router.get("/", getAllTickets);
router.post("/", createTicketValidationRules(), validate, createTicket);
router.patch("/:id", updateTicketValidationRules(), validate, updateTicket);


module.exports = router;

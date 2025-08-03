const { body } = require("express-validator");

const createSubjectValidationRules = () => {
    return [
        // body("subjectCode").exists().notEmpty(),
        body("name").exists().notEmpty()
    ];
};
module.exports = {
    createSubjectValidationRules
};

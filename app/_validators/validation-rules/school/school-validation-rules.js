const { body, param, query } = require("express-validator");
const { v4: uuidv4 } = require("uuid");
const {
  sections,
  classes,
  days,
  eventTimings,
  eResourceTypes
} = require("../../../constants/schools");

const addSchoolValidationRules = () => {
  return [
    body("name").exists().notEmpty(),
    body("email").exists().notEmpty().isEmail(),
    body("address").exists().notEmpty(),
    body("mobile").exists().isLength({ min: 10 }).notEmpty(),
    body("landLine").exists().isLength({ min: 10 }).notEmpty(),
    body("affiliationCode").exists().notEmpty(),
    body("board").exists().notEmpty(),
    // body("logo").isString(),
  ];
};
const updateSchoolValidationRules = () => {
  return [
    body("name").exists().notEmpty(),
    body("email").exists().notEmpty().isEmail(),
    body("address").exists().notEmpty(),
    body("mobile").exists().isLength({ min: 10 }).notEmpty(),
    body("landLine").exists().isLength({ min: 10 }).notEmpty(),
    body("affiliationCode").exists().notEmpty(),
    body("board").exists().notEmpty(),
    param("id").isUUID().withMessage("Not a valid school ID"),
  ];
};

const addCircularValidationRule = () => {
  return [body("title").exists().notEmpty(), body("url").exists().notEmpty()];
};

const addClassValidationRule = () => {
  return [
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
const addTimeTableValidationRules = () => {
  return [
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
    body("day")
      .exists()
      .notEmpty()
      .isIn(days)
      .withMessage(`Days must be one of the following values: ${days}`),
    body("period").exists().notEmpty(),
    body("subject").exists().notEmpty(),
    body("startTime")
      .exists()
      .notEmpty()
      .custom((value, { req, loc, path }) => {
        if (!/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/.test(value)) {
          throw new Error("Not a valid startTime. should be in HH:MM format");
        } else {
          return value;
        }
      }),
    body("endTime")
      .exists()
      .notEmpty()
      .custom((value, { req, loc, path }) => {
        if (!/^(0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$/.test(value)) {
          throw new Error("Not a valid endTime. should be in HH:MM format");
        } else {
          return value;
        }
      }),
    param("uuid").isUUID().withMessage("Not a valid school ID"),
  ];
};

const getTimeTableValidationRules = () => {
  return [
    query("class")
      .exists()
      .notEmpty()
      .isIn(classes)
      .withMessage(`Class must be one of the following values: ${classes}`),
    query("section")
      .exists()
      .notEmpty()
      .isIn(sections)
      .withMessage(`Sections must be one of the following values: ${sections}`),
    query("day")
      .exists()
      .notEmpty()
      .isIn(days)
      .withMessage(`Days must be one of the following values: ${days}`),
  ];
};
const addGalleryImagesValidationRules = () => {
  return [
    body("imageUrls")
      .exists()
      .notEmpty()
      .isArray()
      .custom((value, { req, loc, path }) => {
        if (typeof value == "string") {
          //for single images
          throw new Error("Atleast 2 images required.");
        } else if (value.length >= 1) {
          value.forEach((v) => {
            console.log(
              "v",
              !/((([A-Za-z]{3,9}:(?:\/\/)?)(?:[-;:&=\+\$,\w]+@)?[A-Za-z0-9.-]+|(?:www.|[-;:&=\+\$,\w]+@)[A-Za-z0-9.-]+)((?:\/[\+~%\/.\w-_]*)?\??(?:[-\+=&;%@.\w_]*)#?(?:[\w]*))?)/.test(
                v
              )
            );
            if (
              !/((([A-Za-z]{3,9}:(?:\/\/)?)(?:[-;:&=\+\$,\w]+@)?[A-Za-z0-9.-]+|(?:www.|[-;:&=\+\$,\w]+@)[A-Za-z0-9.-]+)((?:\/[\+~%\/.\w-_]*)?\??(?:[-\+=&;%@.\w_]*)#?(?:[\w]*))?)/.test(
                v
              )
            ) {
              throw new Error("One or more Url is Invalid.");
            }
          });
          return value;
        }
      }),
  ];
};

const addEventsValidationRules = () => {
  return [
    body("class")
      .optional()
      .isIn(classes)
      .withMessage(`Class must be one of the following values: ${classes}`),
    body("section")
      .optional()
      .isIn(sections)
      .withMessage(`Sections must be one of the following values: ${sections}`),
    body("startTime")
      .exists()
      .notEmpty()
      .isISO8601()
      .isAfter()
      .withMessage("startTime is invalid."),
    body("endTime")
      .exists()
      .notEmpty()
      .isISO8601()
      .isAfter()
      .withMessage("endTime is invalid."),
    body("attachment")
      .optional()
      .exists()
      .notEmpty()
      .isURL()
      .withMessage("attachment is invalid."),
    body("description")
      .exists()
      .notEmpty()
      .withMessage("description is Invalid."),
    body("title").exists().notEmpty().withMessage("title is Invalid."),
    param("uuid").isUUID().withMessage("Not a valid school ID"),
  ];
};

const getEventsValidationRules = () => {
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
    query("keyword")
      .optional()
      .exists()
      .notEmpty()
      .withMessage("keyword is invalid."),
    query("timing")
      .optional()
      .exists()
      .notEmpty()
      .isIn(eventTimings)
      .withMessage(
        `timing must be one of the following values: ${eventTimings}`
      ),
    // query("date").optional().exists().notEmpty().isISO8601().withMessage('date is invalid.'),
  ];
};


const addEresourceValidationRules = () => {
  return [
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
      body("type")
      .exists()
      .notEmpty()
      .isIn(eResourceTypes)
      .withMessage(`type must be one of the following values: ${eResourceTypes}`),
    body("subject")
      .exists()
      .notEmpty()
      .withMessage("subject is invalid."),
    body("topic")
      .exists()
      .notEmpty()
      .withMessage("topic is invalid."),
    body("url")
      .exists()
      .notEmpty()
      .isURL()
      .withMessage("url is invalid."),
    body("description")
      .exists()
      .notEmpty()
      .withMessage("description is Invalid."),
      param("uuid").isUUID().withMessage("Not a valid school ID"),
  ];
};

const getEresourcesValidationRules = () => {
  return [
    query("class")
      // .optional()
      .exists()
      .notEmpty()
      .isIn(classes)
      .withMessage(`Class must be one of the following values: ${classes}`),
    query("section")
      // .optional()
      .exists()
      .notEmpty()
      .isIn(sections)
      .withMessage(`Sections must be one of the following values: ${sections}`),
    query("type")
      .optional()
      .exists()
      .notEmpty()
      .isIn(eResourceTypes)
      .withMessage("keyword is invalid."),
    // query("date").optional().exists().notEmpty().isISO8601().withMessage('date is invalid.'),
  ];
};

module.exports = {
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
};

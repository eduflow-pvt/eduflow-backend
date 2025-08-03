const subjectServices = require("../services/subjectServices");
const { commonTransformer } = require('../../transformers/commonTransformer')
module.exports = {
    getAllSubjects: async (req, res, next) => {
        try {
            const subjects = await subjectServices.getAllSubjects(req.user, req.body);
            if (subjects) {
                return res.success({ code: 200, message: 'List of all subjects.', data: commonTransformer(subjects) });
            }
        }
        catch (err) {
            next(err)
        }
    },
    createSubject: async (req, res, next) => {
        console.log("hello", req.body)
        try {
            const createdSubject = await subjectServices.createSubject(req.body);
            if (createdSubject) {
                return res.success({ code: 201, message: 'Subject Added successfully.', data: commonTransformer(createdSubject) });
            }
        }
        catch (err) {
            next(err)
        }
    },

}

const schoolServices = require("../services/schoolServices");
const { School } = require('../../../models');
const SchoolRepository = require('../repositories/schoolRepository');
const schoolRepository = new SchoolRepository(School);
const { commonTransformer } = require('../../transformers/commonTransformer');


module.exports = {
    uploadSchoolImage: async (req, res, next) => {
        try {
            if (req.file && req.file.location) {
            }
            return res.success({ code: 201, message: 'School Image uploaded successfully', data: { url: req.file.location } });
        }
        catch (err) {
            next(err);
        }
    },
    uploadAcademicCalendar: async (req, res, next) => {
        try {
            if (req.file && req.file.location) {
                const school = await schoolRepository.findByPk(req.user.schoolId);
                const schoolUuid = school.uuid;
                await schoolRepository.update({ academicCalendarUrl: req.file.location }, schoolUuid)
                return res.success({ code: 204, message: 'Academic calendar uploaded successfully', data: null });
            }
        }
        catch (err) {
            next(err);
        }
    },

    uploadSchoolCircular: async (req, res, next) => {
        try {
            if (req.file && req.file.location) {
                return res.success({ code: 201, message: 'School circular uploaded successfully', data: { url: req.file.location } });

            }
        }
        catch (err) {
            next(err);
        }
    },
    uploadSchoolGallery: async (req, res, next) => {
        try {

            if (req.files.length) {
                return res.success({ code: 201, message: 'Gallery uploaded successfully', data: { urls: req.files.map(file => file.location) } });
            }
        }
        catch (err) {
            next(err);
        }
    },

    uploadSchoolEresource: async (req, res, next) => {
        try {
            if (req.file && req.file.location) {
                return res.success({ code: 201, message: 'School resource uploaded successfully', data: { url: req.file.location } });

            }
        }
        catch (err) {
            next(err);
        }
    },


}

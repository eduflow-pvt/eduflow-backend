const schoolServices = require("../services/schoolServices");
const { commonTransformer } = require('../../transformers/commonTransformer');
const { classSectionTransformer } = require('../../transformers/schoolTransformer');

const NotFoundError = require('../../errors/notFoundError')


module.exports = {
    getAllSchools: async (req, res) => {
        const schools = await schoolServices.getAllSchools(req, res);

        if (schools) {
            return res.success({ code: 200, message: 'List of all schools', data: commonTransformer(schools) });
        }
        return res.error({ code: 500 })
    },
    getSchoolById: async (req, res) => {
        const school = await schoolServices.getSchoolById(req, res);
        if (!school) {
            return res.success({ code: 404, message: 'Not found', data: null });
        }
        else if (school) {
            return res.success({ code: 200, message: 'School details', data: commonTransformer(school) });
        }
        return res.error({ code: 500 })
    },
    createSchool: async (req, res, next) => {
        try {
            const school = await schoolServices.createSchool(req.body);
            if (school) {
                return res.success({ code: 200, message: 'School details', data: commonTransformer(school) });
            }
        }
        catch (err) {
            next(err)
        }


        // return res.error({ code: 500 })
    },
    updateSchoolById: async (req, res, next) => {
        try {
            const school = await schoolServices.updateSchoolById(req.body, req.params.id);
            if (school) {
                return res.success({ code: 200, message: 'Data Updated successfully', data: commonTransformer(school) });
            }
        }
        catch (err) {
            next(err)
        }
    },

    getSchooolBySchoolCode: async (req, res, next) => {
        try {
            const school = await schoolServices.getSchooolBySchoolCode(req.params.schoolCode);
            if (!school) {
                throw new NotFoundError(['Not a valid school code'])
            }
            return res.success({ code: 200, message: 'School Detail', data: commonTransformer(school) });

        }
        catch (err) {
            next(err)
        }
    },

    addCircular: async (req, res, next) => {
        try {
            const circular = await schoolServices.addCircular(req.body, req.params.uuid, req.user.schoolId);
            if (circular) {
                return res.success({ code: 201, message: 'Cicular uploaded successfully', data: commonTransformer(circular) });
            }
        }
        catch (err) {
            next(err)
        }
    },


    updateCircular: async (req, res, next) => {
        try {
            const schoolUuid = req.params.uuid, circularId = req.params.circularId
            const circular = await schoolServices.updateCircular(req.body, schoolUuid, circularId, req.user.schoolId);
            if (circular) {
                return res.success({ code: 201, message: 'Cicular uploaded successfully', data: commonTransformer(circular) });
            }
        }
        catch (err) {
            next(err)
        }
    },

    deleteCircular: async (req, res, next) => {
        try {
            const schoolUuid = req.params.uuid, circularId = req.params.circularId
            const circular = await schoolServices.deleteCircular(req.body, schoolUuid, circularId, req.user.schoolId);

            if (circular === 1) {
                return res.success({ code: 204, message: 'Event deleted successfully.', data: null });
            } else if (circular === 0) {
                throw new NotFoundError(["Event does not exists"])
            }
        }
        catch (err) {
            next(err)
        }


    },


    getCirculars: async (req, res, next) => {
        try {
            const circulars = await schoolServices.getCirculars(req.params.uuid);
            if (circulars) {
                return res.success({ code: 200, message: 'Ciculars list', data: commonTransformer(circulars) });
            }
        }
        catch (err) {
            next(err)
        }
    },

    getAllClasses: async (req, res, next) => {
        try {
            const classesAndSections = await schoolServices.getAllClasses(req.params.uuid);
            if (classesAndSections) {
                return res.success({ code: 200, message: 'classes and sections list', data: classSectionTransformer(classesAndSections) });
            }
        }
        catch (err) {
            next(err)
        }
    },
    createClass: async (req, res, next) => {
        try {
            const createdClass = await schoolServices.createClass(req.user, req.body);
            if (createdClass) {
                return res.success({ code: 201, message: 'Class and section Added successfully.', data: commonTransformer(createdClass) });
            }
        }
        catch (err) {
            next(err)
        }
    },





    //time table starts here 
    createTimeTable: async (req, res, next) => {
        try {
            const createdTimeTable = await schoolServices.createTimeTable(req.user, req.body);
            if (createdTimeTable) {
                return res.success({ code: 201, message: 'TimeTable created successfully.', data: commonTransformer(createdTimeTable) });
            }
        }
        catch (err) {
            next(err)
        }
    },

    //get time table here 
    getTimeTable: async (req, res, next) => {
        try {
            const TimeTable = await schoolServices.getTimeTable(req.user, req.query);
            if (TimeTable) {
                return res.success({ code: 200, message: 'TimeTable details.', data: commonTransformer(TimeTable) });
            }
        }
        catch (err) {
            next(err)
        }
    },

    //upload school gallery
    uploadGalleryImages: async (req, res, next) => {
        try {
            const galleryImages = await schoolServices.uploadGalleryImages(req.user, req.body.imageUrls);
            if (galleryImages) {
                return res.success({ code: 200, message: 'Gallery images added successfully.', data: commonTransformer(galleryImages) });
            }
        }
        catch (err) {
            next(err)
        }
    },
    getGalleryImages: async (req, res, next) => {
        try {
            const galleryImages = await schoolServices.getGalleryImages(req.user);
            if (galleryImages) {
                return res.success({ code: 200, message: 'Gallery images.', data: commonTransformer(galleryImages) });
            }
        }
        catch (err) {
            next(err)
        }
    },
    addSchoolEvents: async (req, res, next) => {
        try {
            const events = await schoolServices.addSchoolEvents(req.user, req.body);
            if (events) {
                return res.success({ code: 200, message: 'Event added successfully.', data: commonTransformer(events) });
            }
        }
        catch (err) {
            next(err)
        }
    },
    getSchoolEvents: async (req, res, next) => {
        try {
            const events = await schoolServices.getSchoolEvents(req.user, req.query);
            if (events) {
                return res.success({ code: 200, message: 'Events list.', data: commonTransformer(events) });
            }
        }
        catch (err) {
            next(err)
        }
    },
    updateSchoolEvents: async (req, res, next) => {
        try {
            const events = await schoolServices.updateSchoolEvents(req.user, req.body, req.params);
            if (events) {
                return res.success({ code: 200, message: 'Event updated successfully.', data: commonTransformer(events) });
            }
        }
        catch (err) {
            next(err)
        }
    },
    deleteSchoolEvents: async (req, res, next) => {
        try {
            const events = await schoolServices.deleteSchoolEvents(req.user, req.params);

            if (events === 1) {
                return res.success({ code: 204, message: 'Event deleted successfully.', data: null });
            } else if (events === 0) {
                throw new NotFoundError(["Event does not exists"])
            }
        }
        catch (err) {
            next(err)
        }
    },

    //school ticket

    createSchoolTicket: async (req, res, next) => {
        try {
            const ticket = await schoolServices.createSchoolTicket(req.user, req.body);
            if (ticket) {
                return res.success({ code: 201, message: 'Ticket created successfully.', data: commonTransformer(ticket) });
            }
        }
        catch (err) {
            next(err)
        }
    },

    updateSchoolTicket: async (req, res, next) => {
        try {
            const ticket = await schoolServices.updateSchoolTicket(req.user, req.body.status, req.params.ticketId);
            if (ticket) {
                return res.success({ code: 200, message: 'Ticket updated successfully', data: commonTransformer(ticket) });
            }
        }
        catch (err) {
            next(err);
        }
    },



    //e-resources

    addSchoolEResources: async (req, res, next) => {
        try {
            
            const resource = await schoolServices.addSchoolEResources(req.user, req.body);
            if (resource) {
                return res.success({ code: 201, message: 'resource created successfully.', data: commonTransformer(resource) });
            }
        }
        catch (err) {
            next(err)
        }
    },
    getSchoolEResources: async (req, res, next) => {
        try {
            
            const resource = await schoolServices.getSchoolEResources(req.user, req.query);
            if (resource) {
                return res.success({ code: 201, message: 'success', data: commonTransformer(resource) });
            }
        }
        catch (err) {
            next(err)
        }
    },


}

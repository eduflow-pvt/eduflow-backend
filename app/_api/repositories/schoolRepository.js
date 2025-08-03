const BaseRepository = require(__dirname + '/baseRepository');
const { ClassSection, School, Class, Section, Gallery, Event } = require('../../../models')
const { Op } = require('sequelize')
const moment = require('moment')
class SchoolRepository extends BaseRepository {
    constructor(model) {
        super(model)
    }

    async getAllClasses(id) {
        return await ClassSection.findAll({ include: [School, Class, Section], raw: true, nest: true })
    }
    async uploadGalleryImages(images) {
        return await Gallery.bulkCreate(images, { raw: true },)
    }

    async getEvents(eventfilters) {
        const classSectionId = eventfilters.classSectionId;
        const schoolId = eventfilters.schoolId;
        const keyword = eventfilters.keyword;
        const timing = eventfilters.timing;
        const date = eventfilters.date;
        const conditions = {};
        if (classSectionId) {
            conditions.classSectionId = classSectionId;
        }
        if (schoolId) {
            conditions.schoolId = schoolId;
        }
        if (keyword) {
            conditions.title = {
                [Op.like]: '%' + keyword + '%'
            }
        }
        if (timing) {
            if (timing == 'all') {
                //do nothing
            }
            else if (timing == 'upcoming') {
                conditions.startTime = {
                    [Op.gte]: new Date().toISOString()
                }
            }
            else if (timing == 'past') {
                conditions.startTime = {
                    [Op.lte]: new Date().toISOString()
                }
            }
        }
        if (date) {
            conditions.$or = [
                {
                    startTime:
                    {
                        $eq: date
                    }
                },
                {
                    endTime:
                    {
                        $eq: date
                    }
                },
            ]
        }
        //find the events
        const events = await Event.findAll({ where: conditions, raw: true },)
        return events
    }

}

module.exports = SchoolRepository;
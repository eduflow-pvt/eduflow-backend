const BaseRepository = require(__dirname + '/baseRepository');
const { Test, Mark } = require('../../../models')
const moment = require('moment')
class TestRepository extends BaseRepository {
    constructor(model) {
        super(model)
    }
    async getAllTests(testFilters) {
        const classSectionId = testFilters.classSectionId;
        const schoolId = testFilters.schoolId;
        const conditions = {};
        if (classSectionId) {
            conditions.classSectionId = classSectionId;
        }
        if (schoolId) {
            conditions.schoolId = schoolId;
        }

        const tests = await Test.findAll({ where: conditions, raw: true },)
        return tests
    }

    async addTestMarks(marksData) {
        const marks = await Mark.bulkCreate(marksData.marks, { individualHooks: true, raw: true, returning: true })
        return marks
    }


    async getTestMarks(marksFilters) {
        const userId = marksFilters.userId;
        const testId=marksFilters.testId;
        const conditions = {};
        if (userId) {
            conditions.userId = userId;
        }
        if (testId) {
            conditions.testId = testId;
        }
        const marks = await Mark.findAll({ where: conditions, raw: true },)
        return marks
    }


}

module.exports = TestRepository;
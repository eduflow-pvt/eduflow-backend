const { Subject } = require('../../../models');
const UnprocessableEntityError = require('../../errors/unprocessableEntityError');
const BaseRepository = require('../repositories/baseRepository');
const subjectRepository = new BaseRepository(Subject);

module.exports = {
    getAllSubjects: async () => {
        return await subjectRepository.findAll()
    },
    createSubject: async (subjectDetails) => {
        //first find if there are subjects with same name and Code
        const condition = { name: subjectDetails.name }
        const subjects = await subjectRepository.findAllByCondition(condition);
        if (subjects.length) {
            throw new UnprocessableEntityError(['Subject with same Name already exists'])
        }
        return await subjectRepository.create(subjectDetails)
    },
    // updateSubject: async (data, id) => {
    //     return await ticketRepository.update(data, id)
    // }
}

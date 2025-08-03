const BaseRepository = require(__dirname + '/baseRepository');
const { User } = require('../../../models')
class ChatRepository extends BaseRepository {
    constructor(model) {
        super(model)
    }
    async getAllMessages(classSectionId) {
        return await this.model.findAll({ include: [User],where:{classSectionId:classSectionId}, raw: true, nest: true })
    }

}

module.exports = ChatRepository;
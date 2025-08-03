const BaseRepository = require(__dirname + '/baseRepository');
class TicketRepository extends BaseRepository {
    constructor(model) {
        super(model)
    }

}

module.exports = TicketRepository;
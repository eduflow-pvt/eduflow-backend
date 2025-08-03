const BaseRepository = require(__dirname + '/baseRepository');
class CircularRepository extends BaseRepository {
    constructor(model) {
        super(model)
    }

}

module.exports = CircularRepository;
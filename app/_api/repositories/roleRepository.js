const BaseRepository = require(__dirname + '/baseRepository');
class RoleRepository extends BaseRepository {
    constructor(model) {
        super(model)
    }

}

module.exports = RoleRepository;
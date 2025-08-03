const BaseRepository = require(__dirname + '/baseRepository');
const {
  Eresource
} = require('../../../models')
const moment = require('moment')
class EresourceRepository extends BaseRepository {
  constructor(model) {
    super(model)
  }
  async getEresources(filters) {
    let conditions = {};
    const {
      classSectionId,
      schoolId,
      type
    } = filters
    if (classSectionId) {
      conditions.classSectionId = classSectionId;
      conditions.schoolId = schoolId;
    }
    if (type) {
      conditions.type = type;
    }

    const resources = await Eresource.findAll({
      where: conditions,
      raw: true
    })
    return resources;
  }


}


module.exports = EresourceRepository;
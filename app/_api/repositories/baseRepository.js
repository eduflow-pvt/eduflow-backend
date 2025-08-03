const BadRequestError = require("../../errors/badRequestError");
class BaseRepository {
  constructor(model) {
    this.model = model;
  }
  async findAll() {
    return await this.model.findAll({ raw: true });
  }
  async findAllByCondition(condition) {
    return await this.model.findAll({ where: condition, raw: true });
  }
  async findById(uuid) {
    return await this.model.findOne({ where: { uuid: uuid }, raw: true });
  }
  async findByPk(id) {
    return await this.model.findByPk(id, { raw: true });
  }
  async findByCondition(condition) {
    return await this.model.findOne({
      where: condition,
      raw: true,
      attributes: ["*"],
    });
  }
  async create(data) {
    const res = await this.model.create(data);
    return res.get({ plai: true });
  }
  async upsert(data) {
    const res = await this.model.upsert(data);
    return res[0].dataValues;
  }
  async destroy(condition) {
    const res = await this.model.destroy({ where: condition });
    return res;
  }
  async update(data, id) {
    const isUpdated = await this.model.update(data, {
      where: {
        uuid: id,
      },
    });
    if (isUpdated && isUpdated[0] == 1) {
      return await this.findById(id);
    } else if (isUpdated && isUpdated[0] == 0) {
      throw new BadRequestError("Could not update data");
    }
  }
  async delete(uuid) {
    return await this.model.destroy({ where: { uuid: uuid }, raw: true });
  }
}
module.exports = BaseRepository;

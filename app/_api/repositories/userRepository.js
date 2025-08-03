const BaseRepository = require(__dirname + "/baseRepository");
class UserRepository extends BaseRepository {
  constructor(model) {
    super(model);
  }
  async updateUser(userDetails) {
    const isUpdated = await this.model.update(userDetails, {
      where: {
        uuid: userDetails.uuid,
      },
    });
    return isUpdated[0] == 1;
  }
}

module.exports = UserRepository;

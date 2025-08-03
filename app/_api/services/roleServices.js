const RoleRepository = require('../repositories/roleRepository');
const { Role } = require('../../../models');

const roleRepository = new RoleRepository(Role);

module.exports = {
    getAllRoles: async () => {
        return await roleRepository.findAll()
    }
}

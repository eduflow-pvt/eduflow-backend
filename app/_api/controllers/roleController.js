const roleServices = require("../services/roleServices");
const { commonTransformer } = require('../../transformers/commonTransformer')
module.exports = {
    getAllRoles: async (req, res) => {
        const roles = await roleServices.getAllRoles();

        if (roles) {
            return res.success({ code: 200, message: 'List of all roles', data: commonTransformer(roles) });
        }
        return res.error({ code: 500 })
    }
}

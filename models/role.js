'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Role extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Role.init({
    uuid: DataTypes.UUID,
    name: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Role',
  });
  Role.associate = function ({ User }) {
    // associations can be defined here
    Role.hasMany(User, {
      foreignKey: 'roleId', onDelete: 'cascade',
      hooks: true,
    });
  };
  return Role;
};
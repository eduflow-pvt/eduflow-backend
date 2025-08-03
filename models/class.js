'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Class extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Class.init({
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    name: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Class',
  });
  Class.associate = function ({ Section }) {
    // associations can be defined here
    Class.belongsToMany(Section, { through: 'ClassSection', foreignKey: 'classId' })
  };
  return Class;
};
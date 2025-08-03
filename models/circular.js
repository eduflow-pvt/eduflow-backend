'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Circular extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Circular.init({
    title: DataTypes.STRING,
    url: DataTypes.STRING,
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    //relationnal entities
    schoolId: DataTypes.INTEGER,

  }, {
    sequelize,
    modelName: 'Circular',
  });
  Circular.associate = function ({ School }) {
    // associations can be defined here
    Circular.belongsTo(School, { foreignKey: 'schoolId' });
  };
  return Circular;
};
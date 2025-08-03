'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Section extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Section.init({
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    name: DataTypes.STRING,
  }, {
    sequelize,
    modelName: 'Section',
  });
  Section.associate = function ({ Class }) {
    // associations can be defined here
    Section.belongsToMany(Class, { through: 'ClassSection', foreignKey: 'sectionId' })
  };
  return Section;
};
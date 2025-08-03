'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Eresource extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Eresource.init({
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    subject: DataTypes.STRING,
    topic: DataTypes.STRING,
    description: DataTypes.STRING,
    type: DataTypes.STRING,
    url: DataTypes.STRING,
    
    //relational attributes
    schoolId: DataTypes.INTEGER,
    classSectionId: DataTypes.INTEGER,
  }, {
    sequelize,
    modelName: 'Eresource',
  });
  Eresource.associate = function ({ School, ClassSection }) {
    // associations can be defined here
    Eresource.belongsTo(School, { foreignKey: 'schoolId' });
    Eresource.belongsTo(ClassSection, { foreignKey: 'classSectionId' });
  };
  return Eresource;
};
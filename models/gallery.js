'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Gallery extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Gallery.init({
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    url: DataTypes.STRING,
    schoolId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Gallery',
  });
  Gallery.associate = function ({ School }) {
    // associations can be defined here
    Gallery.belongsTo(School, { foreignKey: 'schoolId' })
  };
  return Gallery;
};
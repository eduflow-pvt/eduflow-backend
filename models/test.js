'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Test extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Test.init({
    type: DataTypes.STRING,
    name: DataTypes.STRING,
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    date: DataTypes.DATE,
    subject: DataTypes.STRING,
    schoolId: DataTypes.INTEGER,
    classSectionId: DataTypes.INTEGER,
  }, {
    sequelize,
    modelName: 'Test',
  });
  Test.associate = function ({ School, ClassSection,Mark }) {
    // associations can be defined here
    Test.belongsTo(School, { foreignKey: "schoolId" });
    Test.belongsTo(ClassSection, { foreignKey: "classSectionId" });
    Test.hasMany(Mark, {
      foreignKey: 'testId', onDelete: 'cascade',
      hooks: true,
    });
  };
  return Test;
};
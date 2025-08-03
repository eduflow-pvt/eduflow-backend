'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class ClassSection extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  ClassSection.init({
    id: {
      allowNull: false,
      autoIncrement: true,
      primaryKey: true,
      type: DataTypes.INTEGER
    },
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    sectionId: DataTypes.INTEGER,
    classId: DataTypes.INTEGER,
    schoolId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'ClassSection',
  });
  ClassSection.associate = function ({ School, Class, Section, User, Test,Chat }) {
    // associations can be defined here
    ClassSection.belongsTo(School, { foreignKey: 'schoolId' })
    ClassSection.belongsTo(Class, { foreignKey: 'classId' })

    ClassSection.belongsTo(Section, { foreignKey: 'sectionId' })
    ClassSection.hasMany(User, {
      foreignKey: 'classSectionId', onDelete: 'cascade',
      hooks: true,
    });
    ClassSection.hasMany(Test, {
      foreignKey: 'classSectionId', onDelete: 'cascade',
      hooks: true,
    });
    ClassSection.hasMany(Chat, {
      foreignKey: 'classSectionId', onDelete: 'cascade',
      hooks: true,
    });
  };
  return ClassSection;
};
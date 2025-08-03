'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Event extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Event.init({
    title: DataTypes.STRING,
    startTime: DataTypes.DATE,
    endTime: DataTypes.DATE,
    attachment: DataTypes.STRING,
    description: DataTypes.STRING,
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    schoolId: DataTypes.INTEGER,
    classSectionId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Event',
  });
  Event.associate = function ({ School, ClassSection }) {
    // associations can be defined here
    Event.belongsTo(School, { foreignKey: 'schoolId' });
    Event.belongsTo(ClassSection, { foreignKey: 'classSectionId' });
  };
  return Event;
};
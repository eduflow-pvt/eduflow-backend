"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class TimeTable extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  }
  TimeTable.init(
    {
      day: DataTypes.STRING,
      period: DataTypes.STRING,
      startTime: DataTypes.TIME,
      endTime: DataTypes.TIME,
      uuid: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
      },
      subject: DataTypes.STRING,
      schoolId: DataTypes.INTEGER,
      classSectionId: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "TimeTable",
    }
  );
  TimeTable.associate = function ({ School, ClassSection, Subject }) {
    // associations can be defined here
    TimeTable.belongsTo(School, { foreignKey: "schoolId" });
    TimeTable.belongsTo(ClassSection, { foreignKey: "classSectionId" });
  };
  return TimeTable;
};

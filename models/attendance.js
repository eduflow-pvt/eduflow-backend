'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Attendance extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Attendance.init({
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    status: DataTypes.STRING,
    date: DataTypes.DATE,
    userId: DataTypes.INTEGER,

  }, {
    sequelize,
    modelName: 'Attendance',
  });
  Attendance.associate = function ({ User }) {
    // associations can be defined here
    Attendance.belongsTo(User, { foreignKey: 'userId' });
  };
  return Attendance;
};
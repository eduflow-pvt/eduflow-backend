'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SchoolTicket extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  SchoolTicket.init({
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    date: DataTypes.DATE,
    subject: DataTypes.STRING,
    topic: DataTypes.STRING,
    problem: DataTypes.STRING,
    status: {
      type: DataTypes.STRING,
      defaultValue: 'PENDING'
    },
    //foreign keys
    userId: DataTypes.INTEGER,
    schoolId: DataTypes.INTEGER,
  }, {
    sequelize,
    modelName: 'SchoolTicket',
  });
  SchoolTicket.associate = function ({ User, School }) {
    // associations can be defined here
    SchoolTicket.belongsTo(User, { foreignKey: 'userId' });
    SchoolTicket.belongsTo(School, { foreignKey: 'schoolId' });

  };
  return SchoolTicket;
};
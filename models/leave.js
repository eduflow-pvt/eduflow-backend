'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Leave extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Leave.init({
    startDate: DataTypes.DATE,
    endDate: DataTypes.DATE,
    reason: DataTypes.STRING,
    comment: DataTypes.STRING,
    status: {
      type: DataTypes.STRING,
      defaultValue: 'PENDING'
    },
    userId: DataTypes.INTEGER,
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
  }, {
    sequelize,
    modelName: 'Leave',
  });
  Leave.associate = function ({ User }) {
    // associations can be defined here
    Leave.belongsTo(User, { foreignKey: 'userId' });
  };
  return Leave;
};
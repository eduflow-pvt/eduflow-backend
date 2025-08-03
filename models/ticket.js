'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Ticket extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Ticket.init({
    category: DataTypes.STRING,
    subject: DataTypes.STRING,
    content: DataTypes.STRING,
    //relationnal entities
    userId: DataTypes.INTEGER,
    status: {
      type: DataTypes.STRING,
      defaultValue: 'PENDING'
    },
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
  }, {
    sequelize,
    modelName: 'Ticket',
  });
  Ticket.associate = function ({ User }) {
    // associations can be defined here
    Ticket.belongsTo(User, { foreignKey: 'userId' });
  };
  return Ticket;
};
'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Chat extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Chat.init({
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    text: DataTypes.STRING,
    classSectionId: DataTypes.INTEGER,
    userId:DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Chat',
  });
  Chat.associate = function ({ ClassSection,User }) {
    // associations can be defined here
    Chat.belongsTo(ClassSection, { foreignKey: "classSectionId" });
    Chat.belongsTo(User, { foreignKey: "userId" });
  };
  return Chat;
};
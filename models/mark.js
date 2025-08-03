'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Mark extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
    }
  };
  Mark.init({
    subject: DataTypes.STRING,
    examType: DataTypes.STRING,
    obtainedMarks: DataTypes.INTEGER,
    totalMarks: DataTypes.INTEGER,
    uuid: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4
    },
    testId: DataTypes.INTEGER,
    userId: DataTypes.INTEGER,
  }, {
    sequelize,
    modelName: 'Mark',
  });
  Mark.associate = function ({ Test, User }) {
    // associations can be defined here
    Mark.belongsTo(User, { foreignKey: "userId" });
    Mark.belongsTo(Test, { foreignKey: "testId" });
  };
  return Mark;
};
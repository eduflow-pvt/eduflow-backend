'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Marks', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      uuid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
      },
      subject: {
        type: Sequelize.STRING
      },
      examType: {
        type: Sequelize.STRING
      },
      obtainedMarks: {
        type: Sequelize.INTEGER
      },
      totalMarks: {
        type: Sequelize.INTEGER
      },
      userId: {
        type: Sequelize.INTEGER,
        references: {
          model: "Users", // 'users' refers to table name
          key: "id", // 'id' refers to column name in user table
        },
        // onUpdate: 'CASCADE',
        onDelete: "CASCADE",
      },
      testId: {
        type: Sequelize.INTEGER,
        references: {
          model: "Tests", // 'users' refers to table name
          key: "id", // 'id' refers to column name in user table
        },
        // onUpdate: 'CASCADE',
        onDelete: "CASCADE",
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('Marks');
  }
};
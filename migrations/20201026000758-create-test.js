'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('Tests', {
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
      type: {
        type: Sequelize.STRING
      },
      name: {
        type: Sequelize.STRING
      },
      date: {
        type: Sequelize.DATE
      },
      subject: {
        type: Sequelize.STRING
      },
      classSectionId: {
        type: Sequelize.INTEGER,
        references: {
          model: "ClassSections", // 'users' refers to table name
          key: "id", // 'id' refers to column name in user table
        },
        // onUpdate: 'CASCADE',
        onDelete: "CASCADE",
      },
      schoolId: {
        type: Sequelize.INTEGER,
        references: {
          model: "Schools", // 'users' refers to table name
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
    await queryInterface.dropTable('Tests');
  }
};
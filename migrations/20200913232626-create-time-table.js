"use strict";
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable("TimeTables", {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER,
      },
      day: {
        type: Sequelize.STRING,
      },
      period: {
        type: Sequelize.STRING,
      },
      subject: {
        type: Sequelize.STRING,
      },
      startTime: {
        type: Sequelize.TIME,
      },
      endTime: {
        type: Sequelize.TIME,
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
      uuid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE,
      },
    });
  },
  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable("TimeTables");
  },
};

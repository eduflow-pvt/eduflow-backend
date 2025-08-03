'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('SchoolTickets', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      uuid: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4
      },
      date: {
        type: Sequelize.DATE
      },
      subject: {
        type: Sequelize.STRING
      },
      topic: {
        type: Sequelize.STRING
      },
      problem: {
        type: Sequelize.STRING
      },
      status: {
        type: Sequelize.STRING
      },
      //foreign keys
      userId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Users', // 'users' refers to table name
          key: 'id', // 'id' refers to column name in user table
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      schoolId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Users', // 'users' refers to table name
          key: 'id', // 'id' refers to column name in user table
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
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
    await queryInterface.dropTable('SchoolTickets');
  }
};
'use strict';
module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('ClassSections', {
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
      //foreign keys
      classId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Classes', // 'users' refers to table name
          key: 'id', // 'id' refers to column name in user table
        },
        // onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      sectionId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Sections', // 'users' refers to table name
          key: 'id', // 'id' refers to column name in user table
        },
        // onUpdate: 'CASCADE',
        onDelete: 'CASCADE',
      },
      schoolId: {
        type: Sequelize.INTEGER,
        references: {
          model: 'Schools', // 'users' refers to table name
          key: 'id', // 'id' refers to column name in user table
        },
        // onUpdate: 'CASCADE',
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
    await queryInterface.dropTable('ClassSections');
  }
};
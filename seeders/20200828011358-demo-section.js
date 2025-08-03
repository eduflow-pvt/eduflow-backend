'use strict';
const { v4: uuidv4 } = require('uuid');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    /**
     * Add seed commands here.
     *
     * Example:
     */
    await queryInterface.bulkInsert('Sections', [
      {
        id: 1,
        name: 'A',
        uuid: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 2,
        name: 'B',
        uuid: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 3,
        name: 'C',
        uuid: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 4,
        name: 'D',
        uuid: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 5,
        name: 'E',
        uuid: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 6,
        name: 'F',
        uuid: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 7,
        name: 'G',
        uuid: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        id: 8,
        name: 'H',
        uuid: uuidv4(),
        createdAt: new Date(),
        updatedAt: new Date(),
      }
    ], {});

  },

  down: async (queryInterface, Sequelize) => {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
  }
};

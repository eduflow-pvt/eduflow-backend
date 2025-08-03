'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {

    await queryInterface.bulkInsert('Roles', [
      {
        name: 'student',
        id: 1,
        uuid: 'dfb3f1a8-f647-43b1-b33e-c25608e3614c',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'teacher',
        id: 2,
        uuid: 'cf4133a2-fd57-48b7-9c7c-ef4ec4e4a3e8',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'admin',
        id: 3,
        uuid: '995d8dd3-2739-45b2-9233-a95686ffab1f',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
      {
        name: 'superAdmin',
        id: 4,
        uuid: '73213217-9188-4b1e-a3ac-84f6969854b3',
        createdAt: new Date(),
        updatedAt: new Date(),
      },
    ], {});

  },

  down: async (queryInterface, Sequelize) => {

    await queryInterface.bulkDelete('Roles', null, {});

  }
};

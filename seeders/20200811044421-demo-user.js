'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    /**
     * Add seed commands here.
     *
     * Example:
     */
    await queryInterface.bulkInsert('Users', [{
      name: 'Super Admin',
      uuid: '292a86ab-17ef-43ae-9bba-30be719308d2',
      id: 0,
      isActive: true,
      email: 'admin@eduflowtech.com',
      mobile: '9999999999',
      password: '$2b$10$P5M1xS2SN18DM/xOiGTg6.ddSeakb.iZ4rHlCCGkTNsch678HhZ/O',
      roleId: 4,
      createdAt: new Date(),
      updatedAt: new Date(),
    }], {});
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

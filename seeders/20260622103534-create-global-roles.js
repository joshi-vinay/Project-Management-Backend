'use strict';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */

    await queryInterface.bulkInsert(
      'roles',
      [
        {
        name: "SuperAdmin",
        createdBy: "51b8a640-0322-49f7-94d0-b5765679c41d"
      },
      {
        name: "CompanyAdmin",
        createdBy: "51b8a640-0322-49f7-94d0-b5765679c41d"
      },
      {
        name: "Owner",
        createdBy: "51b8a640-0322-49f7-94d0-b5765679c41d"
      },
      {
        name: "Collaborator",
        createdBy: "51b8a640-0322-49f7-94d0-b5765679c41d"
      },

    ]
    )
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('roles', null, {});
  }
};

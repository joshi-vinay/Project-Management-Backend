'use strict';

import { DataTypes } from 'sequelize';

/** @type {import('sequelize-cli').Migration} */
export default {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
     *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    await queryInterface.createTable(
      'domain',
      {
        id: {
          type: DataTypes.UUID,
          allowNull: false,
          defaultValue: Sequelize.fn('gen_random_uuid'),
          primaryKey: true
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false
        },
        company_id: {
          type: DataTypes.UUID,
          allowNull: false,
          references: {
            model: "companies",
            key: "id"
          },
          onUpdate: "CASCADE",
          onDelete: "SET NULL"
        },
         createdAt: {
          allowNull: true,
          type: DataTypes.DATE,
          defaultValue: Sequelize.fn('now')
        },
        updatedAt: {
          allowNull: true,
          type: DataTypes.DATE,
          defaultValue: Sequelize.fn('now')
        },
         createdBy: {
          allowNull: true,
          type: DataTypes.UUID,
          references: {
            model: 'users',
            key: 'id'
          }
        }
      }
    )
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */

    await queryInterface.dropTable('domain');
  }
};

'use strict';
/** @type {import('sequelize-cli').Migration} */
import { DataTypes } from 'sequelize';
export default {
  async up (queryInterface, Sequelize) {
    /**
     * Add altering commands here.
    *
     * Example:
     * await queryInterface.createTable('users', { id: Sequelize.INTEGER });
     */

    await queryInterface.createTable(
      "projects",
      {
        id: {
          type: DataTypes.UUID,
          primaryKey: true,
          defaultValue: Sequelize.fn('gen_random_uuid'),
          allowNull: false
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false
        },
        description: {
          type: DataTypes.STRING,
          allowNull: true
        },
        company_id: {
          type: DataTypes.UUID,
          allowNull: false,
          references: {
            model: 'companies',
            key: 'id'
          },
          onUpdate: 'CASCADE',
          onDelete: 'SET NULL'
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
    );
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add reverting commands here.
     *
     * Example:
     * await queryInterface.dropTable('users');
     */
    await queryInterface.dropTable('projects')
  }
};

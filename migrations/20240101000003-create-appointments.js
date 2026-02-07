'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('appointments', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      type: {
        type: Sequelize.ENUM('video_call', 'site_visit'),
        allowNull: false,
      },
      scheduledAt: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      status: {
        type: Sequelize.ENUM('scheduled', 'completed', 'cancelled'),
        defaultValue: 'scheduled',
        allowNull: false,
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      buyerId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      sellerId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      propertyId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'properties',
          key: 'id',
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE',
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'),
      },
    });

    // Add indexes
    await queryInterface.addIndex('appointments', ['buyerId'], { name: 'idx_appointments_buyer' });
    await queryInterface.addIndex('appointments', ['sellerId'], { name: 'idx_appointments_seller' });
    await queryInterface.addIndex('appointments', ['propertyId'], { name: 'idx_appointments_property' });
    await queryInterface.addIndex('appointments', ['type'], { name: 'idx_appointments_type' });
    await queryInterface.addIndex('appointments', ['status'], { name: 'idx_appointments_status' });
    await queryInterface.addIndex('appointments', ['scheduledAt'], { name: 'idx_appointments_scheduled' });
    
    // Composite indexes
    await queryInterface.addIndex('appointments', ['buyerId', 'status'], { name: 'idx_buyer_status' });
    await queryInterface.addIndex('appointments', ['sellerId', 'status'], { name: 'idx_seller_status' });
    await queryInterface.addIndex('appointments', ['propertyId', 'scheduledAt'], { name: 'idx_property_scheduled' });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('appointments');
  },
};


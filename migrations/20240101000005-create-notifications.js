'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('notifications', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      type: {
        type: Sequelize.ENUM(
          'appointment_scheduled',
          'appointment_updated',
          'appointment_cancelled',
          'property_approved',
          'property_rejected',
          'seller_approved',
          'seller_blocked'
        ),
        allowNull: false,
      },
      title: {
        type: Sequelize.STRING(200),
        allowNull: false,
      },
      message: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      isRead: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      emailSent: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      smsSent: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      whatsappSent: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      metadata: {
        type: Sequelize.JSON,
        allowNull: true,
      },
      userId: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'users',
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
    await queryInterface.addIndex('notifications', ['userId'], { name: 'idx_notifications_user' });
    await queryInterface.addIndex('notifications', ['type'], { name: 'idx_notifications_type' });
    await queryInterface.addIndex('notifications', ['isRead'], { name: 'idx_notifications_read' });
    
    // Composite indexes
    await queryInterface.addIndex('notifications', ['userId', 'isRead'], { name: 'idx_user_read' });
    await queryInterface.addIndex('notifications', ['type', 'createdAt'], { name: 'idx_type_created' });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('notifications');
  },
};


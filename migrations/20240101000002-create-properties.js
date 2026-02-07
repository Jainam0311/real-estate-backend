'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    await queryInterface.createTable('properties', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      title: {
        type: Sequelize.STRING(200),
        allowNull: false,
      },
      price: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: false,
      },
      configuration: {
        type: Sequelize.ENUM('1BHK', '2BHK', '3BHK', '4BHK', '5BHK', 'Villa', 'Plot'),
        allowNull: false,
      },
      city: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      locality: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      state: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      budgetRange: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },
      possessionDate: {
        type: Sequelize.DATEONLY,
        allowNull: true,
      },
      amenities: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      sampleFlatVideoUrl: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      buildingVideoUrl: {
        type: Sequelize.STRING(500),
        allowNull: true,
      },
      isPremium: {
        type: Sequelize.BOOLEAN,
        defaultValue: false,
      },
      status: {
        type: Sequelize.ENUM('pending', 'approved', 'rejected'),
        defaultValue: 'pending',
        allowNull: false,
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
    await queryInterface.addIndex('properties', ['sellerId'], { name: 'idx_properties_seller' });
    await queryInterface.addIndex('properties', ['city'], { name: 'idx_properties_city' });
    await queryInterface.addIndex('properties', ['state'], { name: 'idx_properties_state' });
    await queryInterface.addIndex('properties', ['price'], { name: 'idx_properties_price' });
    await queryInterface.addIndex('properties', ['configuration'], { name: 'idx_properties_config' });
    await queryInterface.addIndex('properties', ['possessionDate'], { name: 'idx_properties_possession' });
    await queryInterface.addIndex('properties', ['status'], { name: 'idx_properties_status' });
    await queryInterface.addIndex('properties', ['isPremium'], { name: 'idx_properties_premium' });
    
    // Composite indexes
    await queryInterface.addIndex('properties', ['city', 'state'], { name: 'idx_location' });
    await queryInterface.addIndex('properties', ['price', 'configuration'], { name: 'idx_price_config' });
    await queryInterface.addIndex('properties', ['status', 'isPremium'], { name: 'idx_status_premium' });
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.dropTable('properties');
  },
};


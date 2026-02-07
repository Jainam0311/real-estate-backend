const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Property = sequelize.define(
  'Property',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        len: [5, 200],
      },
    },
    price: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: false,
      validate: {
        min: 0,
      },
      index: true,
    },
    configuration: {
      type: DataTypes.ENUM('1BHK', '2BHK', '3BHK', '4BHK', '5BHK', 'Villa', 'Plot'),
      allowNull: false,
      index: true,
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: false,
      index: true,
    },
    locality: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    state: {
      type: DataTypes.STRING(100),
      allowNull: false,
      index: true,
    },
    budgetRange: {
      type: DataTypes.STRING(50),
      allowNull: true,
    },
    possessionDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      index: true,
    },
    amenities: {
      type: DataTypes.TEXT,
      allowNull: true,
      comment: 'Comma-separated or JSON string of amenities',
    },
    sampleFlatVideoUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
      validate: {
        isUrl: true,
      },
    },
    buildingVideoUrl: {
      type: DataTypes.STRING(500),
      allowNull: true,
      validate: {
        isUrl: true,
      },
    },
    isPremium: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      index: true,
      comment: 'Premium listings prioritized in search',
    },
    status: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected'),
      defaultValue: 'pending',
      allowNull: false,
      index: true,
      comment: 'Admin approval status',
    },
    sellerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
      index: true,
    },
  },
  {
    tableName: 'properties',
    timestamps: true,
    indexes: [
      {
        fields: ['city', 'state'],
        name: 'idx_location',
      },
      {
        fields: ['price', 'configuration'],
        name: 'idx_price_config',
      },
      {
        fields: ['status', 'isPremium'],
        name: 'idx_status_premium',
      },
    ],
  }
);

module.exports = Property;


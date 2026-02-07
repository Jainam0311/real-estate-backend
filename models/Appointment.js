const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Appointment = sequelize.define(
  'Appointment',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    type: {
      type: DataTypes.ENUM('video_call', 'site_visit'),
      allowNull: false,
      index: true,
    },
    scheduledAt: {
      type: DataTypes.DATE,
      allowNull: false,
      index: true,
    },
    status: {
      type: DataTypes.ENUM('scheduled', 'completed', 'cancelled'),
      defaultValue: 'scheduled',
      allowNull: false,
      index: true,
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    buyerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
      index: true,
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
    propertyId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'properties',
        key: 'id',
      },
      onDelete: 'CASCADE',
      index: true,
    },
  },
  {
    tableName: 'appointments',
    timestamps: true,
    indexes: [
      {
        fields: ['buyerId', 'status'],
        name: 'idx_buyer_status',
      },
      {
        fields: ['sellerId', 'status'],
        name: 'idx_seller_status',
      },
      {
        fields: ['propertyId', 'scheduledAt'],
        name: 'idx_property_scheduled',
      },
    ],
  }
);

module.exports = Appointment;


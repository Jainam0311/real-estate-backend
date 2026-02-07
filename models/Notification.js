const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Notification = sequelize.define(
  'Notification',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    type: {
      type: DataTypes.ENUM('appointment_scheduled', 'appointment_updated', 'appointment_cancelled', 'property_approved', 'property_rejected', 'seller_approved', 'seller_blocked'),
      allowNull: false,
      index: true,
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
    },
    message: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    isRead: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      index: true,
    },
    emailSent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      comment: 'Mocked email delivery flag',
    },
    smsSent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      comment: 'Mocked SMS delivery flag',
    },
    whatsappSent: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      comment: 'Mocked WhatsApp delivery flag',
    },
    metadata: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Additional data like appointmentId, propertyId, etc.',
    },
    userId: {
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
    tableName: 'notifications',
    timestamps: true,
    indexes: [
      {
        fields: ['userId', 'isRead'],
        name: 'idx_user_read',
      },
      {
        fields: ['type', 'createdAt'],
        name: 'idx_type_created',
      },
    ],
  }
);

module.exports = Notification;


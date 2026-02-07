const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Favorite = sequelize.define(
  'Favorite',
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    buyerId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'users',
        key: 'id',
      },
      onDelete: 'CASCADE',
      primaryKey: false,
    },
    propertyId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'properties',
        key: 'id',
      },
      onDelete: 'CASCADE',
      primaryKey: false,
    },
  },
  {
    tableName: 'favorites',
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['buyerId', 'propertyId'],
        name: 'idx_unique_favorite',
      },
      {
        fields: ['buyerId'],
        name: 'idx_buyer_favorites',
      },
    ],
  }
);

module.exports = Favorite;


const sequelize = require('../config/sequelize');
const User = require('./User');
const Property = require('./Property');
const Appointment = require('./Appointment');
const Favorite = require('./Favorite');
const Notification = require('./Notification');

// Define associations
User.hasMany(Property, { foreignKey: 'sellerId', as: 'properties' });
Property.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });

User.hasMany(Appointment, { foreignKey: 'buyerId', as: 'buyerAppointments' });
User.hasMany(Appointment, { foreignKey: 'sellerId', as: 'sellerAppointments' });
Appointment.belongsTo(User, { foreignKey: 'buyerId', as: 'buyer' });
Appointment.belongsTo(User, { foreignKey: 'sellerId', as: 'seller' });
Appointment.belongsTo(Property, { foreignKey: 'propertyId', as: 'property' });
Property.hasMany(Appointment, { foreignKey: 'propertyId', as: 'appointments' });

User.belongsToMany(Property, {
  through: Favorite,
  foreignKey: 'buyerId',
  otherKey: 'propertyId',
  as: 'favoriteProperties',
});
Property.belongsToMany(User, {
  through: Favorite,
  foreignKey: 'propertyId',
  otherKey: 'buyerId',
  as: 'favoritedBy',
});
Favorite.belongsTo(User, { foreignKey: 'buyerId', as: 'buyer' });
Favorite.belongsTo(Property, { foreignKey: 'propertyId', as: 'property' });

User.hasMany(Notification, { foreignKey: 'userId', as: 'notifications' });
Notification.belongsTo(User, { foreignKey: 'userId', as: 'user' });

module.exports = {
  sequelize,
  User,
  Property,
  Appointment,
  Favorite,
  Notification,
};


const express = require('express');
const router = express.Router();

// Import route modules
const authRoutes = require('./auth');
const propertyRoutes = require('./properties');
const favoriteRoutes = require('./favorites');
const appointmentRoutes = require('./appointments');
const adminRoutes = require('./admin');

// Mount routes
router.use('/auth', authRoutes);
router.use('/properties', propertyRoutes);
router.use('/favorites', favoriteRoutes);
router.use('/appointments', appointmentRoutes);
router.use('/admin', adminRoutes);

module.exports = router;


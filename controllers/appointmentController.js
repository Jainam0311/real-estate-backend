const { Appointment, Property, User } = require('../models');
const { NotFoundError, AuthorizationError, ValidationError } = require('../utils/errors');
const NotificationService = require('../services/notificationService');

/**
 * Appointment Controller
 */
class AppointmentController {
  /**
   * Get user's appointments
   */
  static async getAll(req, res, next) {
    try {
      const { page = 1, limit = 10, status, type } = req.query;
      const offset = (page - 1) * limit;

      const where = {};
      
      // Buyers see their appointments, sellers see appointments for their properties
      if (req.user.role === 'buyer') {
        where.buyerId = req.user.id;
      } else if (req.user.role === 'seller') {
        where.sellerId = req.user.id;
      }

      if (status) where.status = status;
      if (type) where.type = type;

      const { count, rows } = await Appointment.findAndCountAll({
        where,
        include: [
          {
            model: User,
            as: 'buyer',
            attributes: ['id', 'name', 'email', 'phone'],
          },
          {
            model: User,
            as: 'seller',
            attributes: ['id', 'name', 'email', 'phone'],
          },
          {
            model: Property,
            as: 'property',
            attributes: ['id', 'title', 'city', 'locality', 'price'],
          },
        ],
        order: [['scheduledAt', 'ASC']],
        limit: parseInt(limit),
        offset: parseInt(offset),
      });

      res.json({
        success: true,
        data: {
          appointments: rows,
          pagination: {
            total: count,
            page: parseInt(page),
            limit: parseInt(limit),
            pages: Math.ceil(count / limit),
          },
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get single appointment
   */
  static async getById(req, res, next) {
    try {
      const { id } = req.params;

      const appointment = await Appointment.findOne({
        where: { id },
        include: [
          {
            model: User,
            as: 'buyer',
            attributes: ['id', 'name', 'email', 'phone'],
          },
          {
            model: User,
            as: 'seller',
            attributes: ['id', 'name', 'email', 'phone'],
          },
          {
            model: Property,
            as: 'property',
          },
        ],
      });

      if (!appointment) {
        throw new NotFoundError('Appointment');
      }

      // Check authorization
      if (
        req.user.role !== 'admin' &&
        appointment.buyerId !== req.user.id &&
        appointment.sellerId !== req.user.id
      ) {
        throw new AuthorizationError('You do not have access to this appointment');
      }

      res.json({
        success: true,
        data: { appointment },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Create appointment (Buyer only)
   */
  static async create(req, res, next) {
    try {
      if (req.user.role !== 'buyer') {
        throw new AuthorizationError('Only buyers can create appointments');
      }

      const { type, scheduledAt, propertyId, notes } = req.body;

      // Verify property exists and is approved
      const property = await Property.findOne({
        where: { id: propertyId, status: 'approved' },
        include: [{ model: User, as: 'seller' }],
      });

      if (!property) {
        throw new NotFoundError('Property not found or not approved');
      }

      // Check if scheduled time is in the future
      if (new Date(scheduledAt) <= new Date()) {
        throw new ValidationError('Appointment must be scheduled for a future date');
      }

      // Create appointment
      const appointment = await Appointment.create({
        type,
        scheduledAt,
        propertyId,
        buyerId: req.user.id,
        sellerId: property.sellerId,
        notes: notes || null,
        status: 'scheduled',
      });

      // Load relations
      await appointment.reload({
        include: [
          { model: User, as: 'buyer' },
          { model: User, as: 'seller' },
          { model: Property, as: 'property' },
        ],
      });

      // Create notifications
      await NotificationService.create({
        type: 'appointment_scheduled',
        title: 'New Appointment Scheduled',
        message: `Appointment scheduled for ${property.title} on ${new Date(scheduledAt).toLocaleString()}`,
        userId: req.user.id,
        metadata: { appointmentId: appointment.id, propertyId },
      });

      await NotificationService.create({
        type: 'appointment_scheduled',
        title: 'New Appointment Request',
        message: `${req.user.name} has requested an appointment for ${property.title}`,
        userId: property.sellerId,
        metadata: { appointmentId: appointment.id, propertyId },
      });

      res.status(201).json({
        success: true,
        message: 'Appointment created successfully',
        data: { appointment },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update appointment
   */
  static async update(req, res, next) {
    try {
      const { id } = req.params;
      const { type, scheduledAt, status, notes } = req.body;

      const appointment = await Appointment.findByPk(id, {
        include: [{ model: Property, as: 'property' }],
      });

      if (!appointment) {
        throw new NotFoundError('Appointment');
      }

      // Authorization: Buyer can update their own, Seller can update for their properties
      const isAuthorized =
        req.user.role === 'admin' ||
        appointment.buyerId === req.user.id ||
        appointment.sellerId === req.user.id;

      if (!isAuthorized) {
        throw new AuthorizationError('You do not have permission to update this appointment');
      }

      // Update fields
      if (type) appointment.type = type;
      if (scheduledAt) {
        if (new Date(scheduledAt) <= new Date()) {
          throw new ValidationError('Appointment must be scheduled for a future date');
        }
        appointment.scheduledAt = scheduledAt;
      }
      if (status) appointment.status = status;
      if (notes !== undefined) appointment.notes = notes;

      await appointment.save();

      // Create notification
      await NotificationService.create({
        type: 'appointment_updated',
        title: 'Appointment Updated',
        message: `Appointment for ${appointment.property.title} has been updated`,
        userId: appointment.buyerId === req.user.id ? appointment.sellerId : appointment.buyerId,
        metadata: { appointmentId: appointment.id },
      });

      res.json({
        success: true,
        message: 'Appointment updated successfully',
        data: { appointment },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Cancel appointment
   */
  static async cancel(req, res, next) {
    try {
      const { id } = req.params;

      const appointment = await Appointment.findByPk(id, {
        include: [{ model: Property, as: 'property' }],
      });

      if (!appointment) {
        throw new NotFoundError('Appointment');
      }

      // Authorization
      const isAuthorized =
        req.user.role === 'admin' ||
        appointment.buyerId === req.user.id ||
        appointment.sellerId === req.user.id;

      if (!isAuthorized) {
        throw new AuthorizationError('You do not have permission to cancel this appointment');
      }

      appointment.status = 'cancelled';
      await appointment.save();

      // Create notification
      await NotificationService.create({
        type: 'appointment_cancelled',
        title: 'Appointment Cancelled',
        message: `Appointment for ${appointment.property.title} has been cancelled`,
        userId: appointment.buyerId === req.user.id ? appointment.sellerId : appointment.buyerId,
        metadata: { appointmentId: appointment.id },
      });

      res.json({
        success: true,
        message: 'Appointment cancelled successfully',
        data: { appointment },
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AppointmentController;


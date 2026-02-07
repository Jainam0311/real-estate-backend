const { User, Property, Appointment, Favorite, Notification } = require('../models');
const { Op } = require('sequelize');
const { NotFoundError, ValidationError } = require('../utils/errors');
const NotificationService = require('../services/notificationService');

/**
 * Admin Controller
 */
class AdminController {
  /**
   * Get all users
   */
  static async getUsers(req, res, next) {
    try {
      const { page = 1, limit = 20, role, isApproved, isBlocked, search } = req.query;
      const offset = (page - 1) * limit;

      const where = {};
      if (role) where.role = role;
      if (isApproved !== undefined) where.isApproved = isApproved === 'true';
      if (isBlocked !== undefined) where.isBlocked = isBlocked === 'true';
      if (search) {
        where[Op.or] = [
          { name: { [Op.like]: `%${search}%` } },
          { email: { [Op.like]: `%${search}%` } },
        ];
      }

      const { count, rows } = await User.findAndCountAll({
        where,
        attributes: { exclude: ['password'] },
        order: [['createdAt', 'DESC']],
        limit: parseInt(limit),
        offset: parseInt(offset),
      });

      res.json({
        success: true,
        data: {
          users: rows,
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
   * Approve or reject seller
   */
  static async approveSeller(req, res, next) {
    try {
      const { id } = req.params;
      const { isApproved } = req.body;

      const user = await User.findByPk(id);
      if (!user) {
        throw new NotFoundError('User');
      }

      if (user.role !== 'seller') {
        throw new ValidationError('User is not a seller');
      }

      user.isApproved = isApproved;
      await user.save();

      // Create notification
      await NotificationService.create({
        type: isApproved ? 'seller_approved' : 'seller_blocked',
        title: isApproved ? 'Seller Account Approved' : 'Seller Account Rejected',
        message: isApproved
          ? 'Your seller account has been approved. You can now create property listings.'
          : 'Your seller account approval has been rejected. Please contact support.',
        userId: user.id,
        metadata: { userId: user.id },
      });

      res.json({
        success: true,
        message: `Seller ${isApproved ? 'approved' : 'rejected'} successfully`,
        data: { user: user.toJSON() },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Block or unblock user
   */
  static async blockUser(req, res, next) {
    try {
      const { id } = req.params;
      const { isBlocked } = req.body;

      const user = await User.findByPk(id);
      if (!user) {
        throw new NotFoundError('User');
      }

      if (user.id === req.user.id) {
        throw new ValidationError('You cannot block your own account');
      }

      user.isBlocked = isBlocked;
      await user.save();

      // Create notification
      await NotificationService.create({
        type: 'seller_blocked',
        title: isBlocked ? 'Account Blocked' : 'Account Unblocked',
        message: isBlocked
          ? 'Your account has been blocked. Please contact support for assistance.'
          : 'Your account has been unblocked. You can now access the platform.',
        userId: user.id,
        metadata: { userId: user.id },
      });

      res.json({
        success: true,
        message: `User ${isBlocked ? 'blocked' : 'unblocked'} successfully`,
        data: { user: user.toJSON() },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get all properties (including pending/rejected)
   */
  static async getProperties(req, res, next) {
    try {
      const { page = 1, limit = 20, status, sellerId, search } = req.query;
      const offset = (page - 1) * limit;

      const where = {};
      if (status) where.status = status;
      if (sellerId) where.sellerId = sellerId;
      if (search) {
        where[Op.or] = [
          { title: { [Op.like]: `%${search}%` } },
          { city: { [Op.like]: `%${search}%` } },
          { locality: { [Op.like]: `%${search}%` } },
        ];
      }

      const { count, rows } = await Property.findAndCountAll({
        where,
        include: [
          {
            model: User,
            as: 'seller',
            attributes: ['id', 'name', 'email', 'phone'],
          },
        ],
        order: [['createdAt', 'DESC']],
        limit: parseInt(limit),
        offset: parseInt(offset),
      });

      res.json({
        success: true,
        data: {
          properties: rows,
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
   * Approve or reject property
   */
  static async approveProperty(req, res, next) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!['approved', 'rejected'].includes(status)) {
        throw new ValidationError('Status must be either "approved" or "rejected"');
      }

      const property = await Property.findByPk(id, {
        include: [{ model: User, as: 'seller' }],
      });

      if (!property) {
        throw new NotFoundError('Property');
      }

      property.status = status;
      await property.save();

      // Create notification
      await NotificationService.create({
        type: status === 'approved' ? 'property_approved' : 'property_rejected',
        title: status === 'approved' ? 'Property Approved' : 'Property Rejected',
        message: status === 'approved'
          ? `Your property "${property.title}" has been approved and is now live.`
          : `Your property "${property.title}" has been rejected. Please review and resubmit.`,
        userId: property.sellerId,
        metadata: { propertyId: property.id },
      });

      res.json({
        success: true,
        message: `Property ${status} successfully`,
        data: { property },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get platform statistics
   */
  static async getStats(req, res, next) {
    try {
      const [
        totalUsers,
        totalBuyers,
        totalSellers,
        totalProperties,
        approvedProperties,
        pendingProperties,
        totalAppointments,
        scheduledAppointments,
        totalFavorites,
      ] = await Promise.all([
        User.count(),
        User.count({ where: { role: 'buyer' } }),
        User.count({ where: { role: 'seller' } }),
        Property.count(),
        Property.count({ where: { status: 'approved' } }),
        Property.count({ where: { status: 'pending' } }),
        Appointment.count(),
        Appointment.count({ where: { status: 'scheduled' } }),
        Favorite.count(),
      ]);

      res.json({
        success: true,
        data: {
          stats: {
            users: {
              total: totalUsers,
              buyers: totalBuyers,
              sellers: totalSellers,
            },
            properties: {
              total: totalProperties,
              approved: approvedProperties,
              pending: pendingProperties,
            },
            appointments: {
              total: totalAppointments,
              scheduled: scheduledAppointments,
            },
            favorites: {
              total: totalFavorites,
            },
          },
        },
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AdminController;


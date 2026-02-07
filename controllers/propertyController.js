const { Property, User, Favorite, sequelize } = require('../models');
const { Op } = require('sequelize');
const { NotFoundError, AuthorizationError, ValidationError } = require('../utils/errors');
const NotificationService = require('../services/notificationService');

/**
 * Property Controller
 */
class PropertyController {
  /**
   * Get all properties with search and filters (public endpoint)
   */
  static async getAll(req, res, next) {
    try {
      const {
        page = 1,
        limit = 10,
        city,
        state,
        configuration,
        minPrice,
        maxPrice,
        possessionDate,
        isPremium,
        search,
      } = req.query;

      const offset = (page - 1) * limit;
      const where = {
        status: 'approved', // Only show approved properties
      };

      // Apply filters
      if (city) where.city = { [Op.like]: `%${city}%` };
      if (state) where.state = { [Op.like]: `%${state}%` };
      if (configuration) where.configuration = configuration;
      if (minPrice) where.price = { ...where.price, [Op.gte]: parseFloat(minPrice) };
      if (maxPrice) where.price = { ...where.price, [Op.lte]: parseFloat(maxPrice) };
      if (minPrice && maxPrice) {
        where.price = { [Op.between]: [parseFloat(minPrice), parseFloat(maxPrice)] };
      }
      if (possessionDate) where.possessionDate = { [Op.gte]: possessionDate };
      if (isPremium !== undefined) where.isPremium = isPremium === 'true';

      // Search in title, city, locality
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
        order: [
          ['isPremium', 'DESC'], // Premium listings first
          ['createdAt', 'DESC'],
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
      });

      // Check if user has favorited each property
      let favoritePropertyIds = [];
      if (req.user) {
        const favorites = await Favorite.findAll({
          where: { buyerId: req.user.id },
          attributes: ['propertyId'],
        });
        favoritePropertyIds = favorites.map((f) => f.propertyId);
      }

      const properties = rows.map((property) => {
        const propertyData = property.toJSON();
        propertyData.isFavorited = favoritePropertyIds.includes(property.id);
        return propertyData;
      });

      res.json({
        success: true,
        data: {
          properties,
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
   * Get single property by ID
   */
  static async getById(req, res, next) {
    try {
      const { id } = req.params;

      const property = await Property.findOne({
        where: {
          id,
          status: 'approved', // Only show approved properties to public
        },
        include: [
          {
            model: User,
            as: 'seller',
            attributes: ['id', 'name', 'email', 'phone'],
          },
        ],
      });

      if (!property) {
        throw new NotFoundError('Property');
      }

      // Check if favorited (if user is authenticated)
      let isFavorited = false;
      if (req.user) {
        const favorite = await Favorite.findOne({
          where: { buyerId: req.user.id, propertyId: id },
        });
        isFavorited = !!favorite;
      }

      res.json({
        success: true,
        data: {
          property: {
            ...property.toJSON(),
            isFavorited,
          },
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Create new property (Seller only)
   */
  static async create(req, res, next) {
    try {
      // Check if seller is paid
      if (!req.user.isPaid) {
        throw new ValidationError('Payment required before creating properties. Please complete payment first.');
      }

      // Check if seller is approved
      if (req.user.role === 'seller' && !req.user.isApproved) {
        throw new ValidationError('Seller account must be approved by admin before creating properties.');
      }

      const propertyData = {
        ...req.body,
        sellerId: req.user.id,
        status: 'pending', // Requires admin approval
      };

      const property = await Property.create(propertyData);

      // Create notification for admin
      await NotificationService.create({
        type: 'property_approved',
        title: 'New Property Pending Approval',
        message: `Property "${property.title}" by ${req.user.name} is pending approval`,
        userId: req.user.id, // In production, this would be sent to admin users
        metadata: { propertyId: property.id },
      });

      res.status(201).json({
        success: true,
        message: 'Property created successfully. Awaiting admin approval.',
        data: { property },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update property (Seller only - own properties)
   */
  static async update(req, res, next) {
    try {
      const { id } = req.params;

      const property = await Property.findByPk(id);
      if (!property) {
        throw new NotFoundError('Property');
      }

      // Check ownership
      if (property.sellerId !== req.user.id) {
        throw new AuthorizationError('You can only update your own properties');
      }

      // Update property
      await property.update(req.body);

      // Reset status to pending if significant changes made
      if (property.status === 'approved' && (req.body.price || req.body.title)) {
        property.status = 'pending';
        await property.save();
      }

      res.json({
        success: true,
        message: 'Property updated successfully',
        data: { property },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Delete property (Seller only - own properties)
   */
  static async delete(req, res, next) {
    try {
      const { id } = req.params;

      const property = await Property.findByPk(id);
      if (!property) {
        throw new NotFoundError('Property');
      }

      // Check ownership
      if (property.sellerId !== req.user.id) {
        throw new AuthorizationError('You can only delete your own properties');
      }

      await property.destroy();

      res.json({
        success: true,
        message: 'Property deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get seller's own properties
   */
  static async getMyProperties(req, res, next) {
    try {
      const { page = 1, limit = 10, status } = req.query;
      const offset = (page - 1) * limit;

      const where = { sellerId: req.user.id };
      if (status) where.status = status;

      const { count, rows } = await Property.findAndCountAll({
        where,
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
}

module.exports = PropertyController;


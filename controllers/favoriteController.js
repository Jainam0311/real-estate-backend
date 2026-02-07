const { Favorite, Property, User } = require('../models');
const { NotFoundError, ValidationError } = require('../utils/errors');

/**
 * Favorite Controller
 */
class FavoriteController {
  /**
   * Get user's favorites
   */
  static async getAll(req, res, next) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const offset = (page - 1) * limit;

      const { count, rows } = await Favorite.findAndCountAll({
        where: { buyerId: req.user.id },
        include: [
          {
            model: Property,
            as: 'property',
            where: { status: 'approved' }, // Only show approved properties
            include: [
              {
                model: User,
                as: 'seller',
                attributes: ['id', 'name', 'email', 'phone'],
              },
            ],
          },
        ],
        order: [['createdAt', 'DESC']],
        limit: parseInt(limit),
        offset: parseInt(offset),
      });

      res.json({
        success: true,
        data: {
          favorites: rows.map((favorite) => ({
            id: favorite.id,
            property: favorite.property,
            createdAt: favorite.createdAt,
          })),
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
   * Add property to favorites
   */
  static async add(req, res, next) {
    try {
      const { propertyId } = req.body;

      // Check if property exists and is approved
      const property = await Property.findOne({
        where: { id: propertyId, status: 'approved' },
      });

      if (!property) {
        throw new NotFoundError('Property not found or not approved');
      }

      // Check if already favorited
      const existingFavorite = await Favorite.findOne({
        where: { buyerId: req.user.id, propertyId },
      });

      if (existingFavorite) {
        throw new ValidationError('Property is already in favorites');
      }

      // Create favorite
      const favorite = await Favorite.create({
        buyerId: req.user.id,
        propertyId,
      });

      res.status(201).json({
        success: true,
        message: 'Property added to favorites',
        data: { favorite },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Remove property from favorites
   */
  static async remove(req, res, next) {
    try {
      const { id } = req.params;

      const favorite = await Favorite.findOne({
        where: { id, buyerId: req.user.id },
      });

      if (!favorite) {
        throw new NotFoundError('Favorite');
      }

      await favorite.destroy();

      res.json({
        success: true,
        message: 'Property removed from favorites',
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = FavoriteController;


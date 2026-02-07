const express = require('express');
const router = express.Router();
const FavoriteController = require('../controllers/favoriteController');
const { authenticate } = require('../middlewares/auth');
const { authorize } = require('../middlewares/auth');
const { validate } = require('../middlewares/validation');
const Joi = require('joi');

const addFavoriteSchema = Joi.object({
  propertyId: Joi.number().integer().positive().required(),
});

/**
 * @swagger
 * /api/favorites:
 *   get:
 *     summary: Get user's favorite properties
 *     tags: [Favorites]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: List of favorite properties
 *       401:
 *         description: Authentication required
 */
router.get('/', authenticate, authorize('buyer'), FavoriteController.getAll);

/**
 * @swagger
 * /api/favorites:
 *   post:
 *     summary: Add property to favorites
 *     tags: [Favorites]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - propertyId
 *             properties:
 *               propertyId:
 *                 type: integer
 *     responses:
 *       201:
 *         description: Property added to favorites
 *       400:
 *         description: Already in favorites
 */
router.post(
  '/',
  authenticate,
  authorize('buyer'),
  validate(addFavoriteSchema),
  FavoriteController.add
);

/**
 * @swagger
 * /api/favorites/{id}:
 *   delete:
 *     summary: Remove property from favorites
 *     tags: [Favorites]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Property removed from favorites
 *       404:
 *         description: Favorite not found
 */
router.delete('/:id', authenticate, authorize('buyer'), FavoriteController.remove);

module.exports = router;


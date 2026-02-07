const express = require('express');
const router = express.Router();
const PropertyController = require('../controllers/propertyController');
const { authenticate, optionalAuth } = require('../middlewares/auth');
const { authorize } = require('../middlewares/auth');
const { validate } = require('../middlewares/validation');
const {
  createPropertySchema,
  updatePropertySchema,
  propertyQuerySchema,
} = require('../validations/property');

/**
 * @swagger
 * /api/properties:
 *   get:
 *     summary: Get all properties (public)
 *     tags: [Properties]
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: city
 *         schema:
 *           type: string
 *       - in: query
 *         name: state
 *         schema:
 *           type: string
 *       - in: query
 *         name: configuration
 *         schema:
 *           type: string
 *           enum: [1BHK, 2BHK, 3BHK, 4BHK, 5BHK, Villa, Plot]
 *       - in: query
 *         name: minPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: maxPrice
 *         schema:
 *           type: number
 *       - in: query
 *         name: possessionDate
 *         schema:
 *           type: string
 *           format: date
 *       - in: query
 *         name: isPremium
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of approved properties
 */
router.get(
  '/',
  optionalAuth,
  validate(propertyQuerySchema, 'query'),
  PropertyController.getAll
);

/**
 * @swagger
 * /api/properties/{id}:
 *   get:
 *     summary: Get property by ID
 *     tags: [Properties]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Property details
 *       404:
 *         description: Property not found
 */
router.get('/:id', optionalAuth, PropertyController.getById);

/**
 * @swagger
 * /api/properties:
 *   post:
 *     summary: Create new property (Seller only)
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     description: Requires seller to be paid and approved
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Property'
 *     responses:
 *       201:
 *         description: Property created (pending approval)
 *       403:
 *         description: Payment required or insufficient permissions
 */
router.post(
  '/',
  authenticate,
  authorize('seller'),
  validate(createPropertySchema),
  PropertyController.create
);

/**
 * @swagger
 * /api/properties/{id}:
 *   put:
 *     summary: Update property (Seller - own properties only)
 *     tags: [Properties]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Property'
 *     responses:
 *       200:
 *         description: Property updated
 *       403:
 *         description: Can only update own properties
 */
router.put(
  '/:id',
  authenticate,
  authorize('seller'),
  validate(updatePropertySchema),
  PropertyController.update
);

/**
 * @swagger
 * /api/properties/{id}:
 *   delete:
 *     summary: Delete property (Seller - own properties only)
 *     tags: [Properties]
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
 *         description: Property deleted
 *       403:
 *         description: Can only delete own properties
 */
router.delete('/:id', authenticate, authorize('seller'), PropertyController.delete);

/**
 * @swagger
 * /api/properties/my/list:
 *   get:
 *     summary: Get seller's own properties
 *     tags: [Properties]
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
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [pending, approved, rejected]
 *     responses:
 *       200:
 *         description: List of seller's properties
 */
router.get('/my/list', authenticate, authorize('seller'), PropertyController.getMyProperties);

module.exports = router;


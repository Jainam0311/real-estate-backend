const express = require('express');
const router = express.Router();
const AdminController = require('../controllers/adminController');
const { authenticate } = require('../middlewares/auth');
const { authorize } = require('../middlewares/auth');
const { validate } = require('../middlewares/validation');
const {
  approveSellerSchema,
  blockUserSchema,
} = require('../validations/user');
const { approvePropertySchema } = require('../validations/property');

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     summary: Get all users (Admin only)
 *     tags: [Admin]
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
 *         name: role
 *         schema:
 *           type: string
 *           enum: [buyer, seller, admin]
 *       - in: query
 *         name: isApproved
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: isBlocked
 *         schema:
 *           type: boolean
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of users
 *       403:
 *         description: Admin access required
 */
router.get('/users', authenticate, authorize('admin'), AdminController.getUsers);

/**
 * @swagger
 * /api/admin/users/{id}/approve:
 *   put:
 *     summary: Approve or reject seller
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - isApproved
 *             properties:
 *               isApproved:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: Seller approval status updated
 */
router.put(
  '/users/:id/approve',
  authenticate,
  authorize('admin'),
  validate(approveSellerSchema),
  AdminController.approveSeller
);

/**
 * @swagger
 * /api/admin/users/{id}/block:
 *   put:
 *     summary: Block or unblock user
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - isBlocked
 *             properties:
 *               isBlocked:
 *                 type: boolean
 *     responses:
 *       200:
 *         description: User block status updated
 */
router.put(
  '/users/:id/block',
  authenticate,
  authorize('admin'),
  validate(blockUserSchema),
  AdminController.blockUser
);

/**
 * @swagger
 * /api/admin/properties:
 *   get:
 *     summary: Get all properties including pending/rejected (Admin only)
 *     tags: [Admin]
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
 *       - in: query
 *         name: sellerId
 *         schema:
 *           type: integer
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of all properties
 */
router.get('/properties', authenticate, authorize('admin'), AdminController.getProperties);

/**
 * @swagger
 * /api/admin/properties/{id}/approve:
 *   put:
 *     summary: Approve or reject property
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [approved, rejected]
 *     responses:
 *       200:
 *         description: Property approval status updated
 */
router.put(
  '/properties/:id/approve',
  authenticate,
  authorize('admin'),
  validate(approvePropertySchema),
  AdminController.approveProperty
);

/**
 * @swagger
 * /api/admin/stats:
 *   get:
 *     summary: Get platform statistics (Admin only)
 *     tags: [Admin]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Platform statistics
 */
router.get('/stats', authenticate, authorize('admin'), AdminController.getStats);

module.exports = router;


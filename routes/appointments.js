const express = require('express');
const router = express.Router();
const AppointmentController = require('../controllers/appointmentController');
const { authenticate } = require('../middlewares/auth');
const { validate } = require('../middlewares/validation');
const {
  createAppointmentSchema,
  updateAppointmentSchema,
  appointmentQuerySchema,
} = require('../validations/appointment');

/**
 * @swagger
 * /api/appointments:
 *   get:
 *     summary: Get user's appointments
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     description: Buyers see their appointments, Sellers see appointments for their properties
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
 *           enum: [scheduled, completed, cancelled]
 *       - in: query
 *         name: type
 *         schema:
 *           type: string
 *           enum: [video_call, site_visit]
 *     responses:
 *       200:
 *         description: List of appointments
 */
router.get(
  '/',
  authenticate,
  validate(appointmentQuerySchema, 'query'),
  AppointmentController.getAll
);

/**
 * @swagger
 * /api/appointments/{id}:
 *   get:
 *     summary: Get appointment by ID
 *     tags: [Appointments]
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
 *         description: Appointment details
 */
router.get('/:id', authenticate, AppointmentController.getById);

/**
 * @swagger
 * /api/appointments:
 *   post:
 *     summary: Create appointment (Buyer only)
 *     tags: [Appointments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Appointment'
 *     responses:
 *       201:
 *         description: Appointment created
 *       403:
 *         description: Only buyers can create appointments
 */
router.post(
  '/',
  authenticate,
  validate(createAppointmentSchema),
  AppointmentController.create
);

/**
 * @swagger
 * /api/appointments/{id}:
 *   put:
 *     summary: Update appointment
 *     tags: [Appointments]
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
 *             $ref: '#/components/schemas/Appointment'
 *     responses:
 *       200:
 *         description: Appointment updated
 */
router.put(
  '/:id',
  authenticate,
  validate(updateAppointmentSchema),
  AppointmentController.update
);

/**
 * @swagger
 * /api/appointments/{id}/cancel:
 *   post:
 *     summary: Cancel appointment
 *     tags: [Appointments]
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
 *         description: Appointment cancelled
 */
router.post('/:id/cancel', authenticate, AppointmentController.cancel);

module.exports = router;


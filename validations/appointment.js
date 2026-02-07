const Joi = require('joi');

const createAppointmentSchema = Joi.object({
  type: Joi.string().valid('video_call', 'site_visit').required(),
  scheduledAt: Joi.date().iso().greater('now').required(),
  propertyId: Joi.number().integer().positive().required(),
  notes: Joi.string().max(500).optional().allow(''),
});

const updateAppointmentSchema = Joi.object({
  type: Joi.string().valid('video_call', 'site_visit').optional(),
  scheduledAt: Joi.date().iso().greater('now').optional(),
  status: Joi.string().valid('scheduled', 'completed', 'cancelled').optional(),
  notes: Joi.string().max(500).optional().allow(''),
});

const appointmentQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  status: Joi.string().valid('scheduled', 'completed', 'cancelled').optional(),
  type: Joi.string().valid('video_call', 'site_visit').optional(),
});

module.exports = {
  createAppointmentSchema,
  updateAppointmentSchema,
  appointmentQuerySchema,
};


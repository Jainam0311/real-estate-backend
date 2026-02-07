const Joi = require('joi');

const createPropertySchema = Joi.object({
  title: Joi.string().min(5).max(200).required(),
  price: Joi.number().positive().required(),
  configuration: Joi.string().valid('1BHK', '2BHK', '3BHK', '4BHK', '5BHK', 'Villa', 'Plot').required(),
  city: Joi.string().min(2).max(100).required(),
  locality: Joi.string().min(2).max(100).required(),
  state: Joi.string().min(2).max(100).required(),
  budgetRange: Joi.string().optional(),
  possessionDate: Joi.date().iso().optional(),
  amenities: Joi.string().optional(),
  sampleFlatVideoUrl: Joi.string().uri().optional().allow(''),
  buildingVideoUrl: Joi.string().uri().optional().allow(''),
  isPremium: Joi.boolean().default(false),
});

const updatePropertySchema = Joi.object({
  title: Joi.string().min(5).max(200).optional(),
  price: Joi.number().positive().optional(),
  configuration: Joi.string().valid('1BHK', '2BHK', '3BHK', '4BHK', '5BHK', 'Villa', 'Plot').optional(),
  city: Joi.string().min(2).max(100).optional(),
  locality: Joi.string().min(2).max(100).optional(),
  state: Joi.string().min(2).max(100).optional(),
  budgetRange: Joi.string().optional().allow(''),
  possessionDate: Joi.date().iso().optional().allow(null),
  amenities: Joi.string().optional().allow(''),
  sampleFlatVideoUrl: Joi.string().uri().optional().allow(''),
  buildingVideoUrl: Joi.string().uri().optional().allow(''),
  isPremium: Joi.boolean().optional(),
});

const propertyQuerySchema = Joi.object({
  page: Joi.number().integer().min(1).default(1),
  limit: Joi.number().integer().min(1).max(100).default(10),
  city: Joi.string().optional(),
  state: Joi.string().optional(),
  configuration: Joi.string().valid('1BHK', '2BHK', '3BHK', '4BHK', '5BHK', 'Villa', 'Plot').optional(),
  minPrice: Joi.number().positive().optional(),
  maxPrice: Joi.number().positive().optional(),
  possessionDate: Joi.date().iso().optional(),
  isPremium: Joi.boolean().optional(),
  search: Joi.string().optional(),
});

const approvePropertySchema = Joi.object({
  status: Joi.string().valid('approved', 'rejected').required(),
});

module.exports = {
  createPropertySchema,
  updatePropertySchema,
  propertyQuerySchema,
  approvePropertySchema,
};


const Joi = require('joi');

const registerSchema = Joi.object({
  name: Joi.string().min(2).max(100).required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).optional(),
  role: Joi.string().valid('buyer', 'seller').default('buyer'),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const updateProfileSchema = Joi.object({
  name: Joi.string().min(2).max(100).optional(),
  phone: Joi.string().pattern(/^[0-9]{10}$/).optional(),
});

const approveSellerSchema = Joi.object({
  isApproved: Joi.boolean().required(),
});

const blockUserSchema = Joi.object({
  isBlocked: Joi.boolean().required(),
});

module.exports = {
  registerSchema,
  loginSchema,
  updateProfileSchema,
  approveSellerSchema,
  blockUserSchema,
};


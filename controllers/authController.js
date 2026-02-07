const { User } = require('../models');
const { generateToken } = require('../utils/jwt');
const { AuthenticationError, ValidationError } = require('../utils/errors');

/**
 * Authentication Controller
 */
class AuthController {
  /**
   * Register new user
   */
  static async register(req, res, next) {
    try {
      const { name, email, password, phone, role } = req.body;

      // Check if user already exists
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        throw new ValidationError('User with this email already exists');
      }

      // Create user
      const user = await User.create({
        name,
        email,
        password,
        phone,
        role: role || 'buyer',
      });

      // Generate token
      const token = generateToken({ id: user.id, email: user.email, role: user.role });

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          user: user.toJSON(),
          token,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * User login
   */
  static async login(req, res, next) {
    try {
      const { email, password } = req.body;

      // Find user
      const user = await User.findOne({ where: { email } });
      if (!user) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Check if blocked
      if (user.isBlocked) {
        throw new AuthenticationError('Account is blocked. Please contact support.');
      }

      // Verify password
      const isPasswordValid = await user.comparePassword(password);
      if (!isPasswordValid) {
        throw new AuthenticationError('Invalid email or password');
      }

      // Generate token
      const token = generateToken({ id: user.id, email: user.email, role: user.role });

      res.json({
        success: true,
        message: 'Login successful',
        data: {
          user: user.toJSON(),
          token,
        },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Get current user profile
   */
  static async getProfile(req, res, next) {
    try {
      const user = await User.findByPk(req.user.id, {
        attributes: { exclude: ['password'] },
      });

      res.json({
        success: true,
        data: { user },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Update user profile
   */
  static async updateProfile(req, res, next) {
    try {
      const { name, phone } = req.body;
      const user = await User.findByPk(req.user.id);

      if (name) user.name = name;
      if (phone) user.phone = phone;

      await user.save();

      res.json({
        success: true,
        message: 'Profile updated successfully',
        data: { user: user.toJSON() },
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * Mock payment for seller registration
   */
  static async processPayment(req, res, next) {
    try {
      if (req.user.role !== 'seller') {
        throw new ValidationError('Only sellers can process payment');
      }

      const user = await User.findByPk(req.user.id);
      
      // Mock payment processing
      // In production, this would integrate with payment gateway
      user.isPaid = true;
      await user.save();

      res.json({
        success: true,
        message: 'Payment processed successfully',
        data: { user: user.toJSON() },
      });
    } catch (error) {
      next(error);
    }
  }
}

module.exports = AuthController;


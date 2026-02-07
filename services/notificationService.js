const { Notification } = require('../models');

/**
 * Notification Service
 * Handles creation and management of notifications (mocked delivery)
 */
class NotificationService {
  /**
   * Create a notification
   * @param {Object} data - Notification data
   * @returns {Promise<Notification>}
   */
  static async create(data) {
    const notification = await Notification.create({
      type: data.type,
      title: data.title,
      message: data.message,
      userId: data.userId,
      metadata: data.metadata || null,
      // Mocked delivery flags - in production, these would be set after actual delivery
      emailSent: false,
      smsSent: false,
      whatsappSent: false,
    });

    // Mock notification delivery
    // In production, this would trigger actual email/SMS/WhatsApp services
    await this.mockDelivery(notification);

    return notification;
  }

  /**
   * Mock notification delivery
   * In production, this would integrate with actual notification services
   */
  static async mockDelivery(notification) {
    // Simulate async delivery
    setTimeout(async () => {
      try {
        // Mock email delivery
        notification.emailSent = true;
        
        // Mock SMS delivery (only for important notifications)
        if (['appointment_scheduled', 'appointment_cancelled', 'property_approved'].includes(notification.type)) {
          notification.smsSent = true;
        }
        
        // Mock WhatsApp delivery (only for appointments)
        if (notification.type.startsWith('appointment_')) {
          notification.whatsappSent = true;
        }
        
        await notification.save();
      } catch (error) {
        console.error('Error in mock notification delivery:', error);
      }
    }, 100);
  }

  /**
   * Mark notification as read
   */
  static async markAsRead(notificationId, userId) {
    const notification = await Notification.findOne({
      where: { id: notificationId, userId },
    });

    if (!notification) {
      throw new Error('Notification not found');
    }

    notification.isRead = true;
    await notification.save();
    return notification;
  }

  /**
   * Get user notifications
   */
  static async getUserNotifications(userId, options = {}) {
    const { limit = 20, offset = 0, isRead = null } = options;
    
    const where = { userId };
    if (isRead !== null) {
      where.isRead = isRead;
    }

    return await Notification.findAndCountAll({
      where,
      limit,
      offset,
      order: [['createdAt', 'DESC']],
    });
  }
}

module.exports = NotificationService;


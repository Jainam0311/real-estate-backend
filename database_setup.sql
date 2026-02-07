-- =====================================================
-- Real Estate Platform - Database Setup Script
-- =====================================================
-- This script creates the database and all tables
-- Run this first before inserting dummy data
-- =====================================================

-- Create Database
CREATE DATABASE IF NOT EXISTS real_estate_db;
USE real_estate_db;

-- =====================================================
-- Table: users
-- =====================================================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(20),
  role ENUM('buyer', 'seller', 'admin') NOT NULL DEFAULT 'buyer',
  isPaid BOOLEAN DEFAULT FALSE,
  isApproved BOOLEAN DEFAULT FALSE,
  isBlocked BOOLEAN DEFAULT FALSE,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_users_email (email),
  INDEX idx_users_role (role)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================
-- Table: properties
-- =====================================================
CREATE TABLE IF NOT EXISTS properties (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  price DECIMAL(12, 2) NOT NULL,
  configuration ENUM('1BHK', '2BHK', '3BHK', '4BHK', '5BHK', 'Villa', 'Plot') NOT NULL,
  city VARCHAR(100) NOT NULL,
  locality VARCHAR(100) NOT NULL,
  state VARCHAR(100) NOT NULL,
  budgetRange VARCHAR(50),
  possessionDate DATE,
  amenities TEXT,
  sampleFlatVideoUrl VARCHAR(500),
  buildingVideoUrl VARCHAR(500),
  isPremium BOOLEAN DEFAULT FALSE,
  status ENUM('pending', 'approved', 'rejected') NOT NULL DEFAULT 'pending',
  sellerId INT NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (sellerId) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX idx_properties_seller (sellerId),
  INDEX idx_properties_city (city),
  INDEX idx_properties_state (state),
  INDEX idx_properties_price (price),
  INDEX idx_properties_config (configuration),
  INDEX idx_properties_possession (possessionDate),
  INDEX idx_properties_status (status),
  INDEX idx_properties_premium (isPremium),
  INDEX idx_location (city, state),
  INDEX idx_price_config (price, configuration),
  INDEX idx_status_premium (status, isPremium)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================
-- Table: appointments
-- =====================================================
CREATE TABLE IF NOT EXISTS appointments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM('video_call', 'site_visit') NOT NULL,
  scheduledAt DATETIME NOT NULL,
  status ENUM('scheduled', 'completed', 'cancelled') NOT NULL DEFAULT 'scheduled',
  notes TEXT,
  buyerId INT NOT NULL,
  sellerId INT NOT NULL,
  propertyId INT NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (buyerId) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (sellerId) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (propertyId) REFERENCES properties(id) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX idx_appointments_buyer (buyerId),
  INDEX idx_appointments_seller (sellerId),
  INDEX idx_appointments_property (propertyId),
  INDEX idx_appointments_type (type),
  INDEX idx_appointments_status (status),
  INDEX idx_appointments_scheduled (scheduledAt),
  INDEX idx_buyer_status (buyerId, status),
  INDEX idx_seller_status (sellerId, status),
  INDEX idx_property_scheduled (propertyId, scheduledAt)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================
-- Table: favorites
-- =====================================================
CREATE TABLE IF NOT EXISTS favorites (
  id INT AUTO_INCREMENT PRIMARY KEY,
  buyerId INT NOT NULL,
  propertyId INT NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (buyerId) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (propertyId) REFERENCES properties(id) ON DELETE CASCADE ON UPDATE CASCADE,
  UNIQUE INDEX idx_unique_favorite (buyerId, propertyId),
  INDEX idx_buyer_favorites (buyerId),
  INDEX idx_favorites_property (propertyId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================
-- Table: notifications
-- =====================================================
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  type ENUM(
    'appointment_scheduled',
    'appointment_updated',
    'appointment_cancelled',
    'property_approved',
    'property_rejected',
    'seller_approved',
    'seller_blocked'
  ) NOT NULL,
  title VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  isRead BOOLEAN DEFAULT FALSE,
  emailSent BOOLEAN DEFAULT FALSE,
  smsSent BOOLEAN DEFAULT FALSE,
  whatsappSent BOOLEAN DEFAULT FALSE,
  metadata JSON,
  userId INT NOT NULL,
  createdAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updatedAt DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
  INDEX idx_notifications_user (userId),
  INDEX idx_notifications_type (type),
  INDEX idx_notifications_read (isRead),
  INDEX idx_user_read (userId, isRead),
  INDEX idx_type_created (type, createdAt)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- =====================================================
-- Setup Complete
-- =====================================================
SELECT 'Database setup completed successfully!' AS Status;


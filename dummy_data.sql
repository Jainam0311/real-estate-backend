-- =====================================================
-- Real Estate Platform - Dummy Data Insert Script
-- =====================================================
-- This script inserts dummy data for testing
-- Run this AFTER running database_setup.sql
-- =====================================================

USE real_estate_db;

-- =====================================================
-- Clear existing data (optional - uncomment if needed)
-- =====================================================
-- SET FOREIGN_KEY_CHECKS = 0;
-- TRUNCATE TABLE notifications;
-- TRUNCATE TABLE favorites;
-- TRUNCATE TABLE appointments;
-- TRUNCATE TABLE properties;
-- TRUNCATE TABLE users;
-- SET FOREIGN_KEY_CHECKS = 1;

-- =====================================================
-- Insert Users
-- =====================================================
-- Note: Passwords are bcrypt hashed
-- Admin password: "admin123"
-- All other passwords: "password123"
-- Hashes generated using: node generate_password_hash.js

INSERT INTO users (name, email, password, phone, role, isPaid, isApproved, isBlocked, createdAt, updatedAt) VALUES
-- Admin User (password: admin123)
('Admin User', 'admin@realestate.com', '$2a$10$P7rLuNtfGadMtL5q6DB2quxsgij6zEP84RrvSYYwJFsicgG7Z3CFa', '1234567890', 'admin', TRUE, TRUE, FALSE, NOW(), NOW()),

-- Sellers (Builders) (password: password123)
('Rajesh Builders', 'rajesh@builder.com', '$2a$10$5SjR9BpyX9.AoukppeKo9uIo2rEzqasp7n.LiawGICCBfi8yandta', '9876543210', 'seller', TRUE, TRUE, FALSE, NOW(), NOW()),
('Mumbai Developers', 'mumbai@developer.com', '$2a$10$5SjR9BpyX9.AoukppeKo9uIo2rEzqasp7n.LiawGICCBfi8yandta', '9876543211', 'seller', TRUE, TRUE, FALSE, NOW(), NOW()),
('Delhi Constructions', 'delhi@construction.com', '$2a$10$5SjR9BpyX9.AoukppeKo9uIo2rEzqasp7n.LiawGICCBfi8yandta', '9876543212', 'seller', TRUE, TRUE, FALSE, NOW(), NOW()),
('Bangalore Homes', 'bangalore@homes.com', '$2a$10$5SjR9BpyX9.AoukppeKo9uIo2rEzqasp7n.LiawGICCBfi8yandta', '9876543213', 'seller', TRUE, FALSE, FALSE, NOW(), NOW()), -- Not approved yet
('Pune Properties', 'pune@property.com', '$2a$10$5SjR9BpyX9.AoukppeKo9uIo2rEzqasp7n.LiawGICCBfi8yandta', '9876543214', 'seller', FALSE, FALSE, FALSE, NOW(), NOW()), -- Not paid

-- Buyers (password: password123)
('John Doe', 'john@example.com', '$2a$10$5SjR9BpyX9.AoukppeKo9uIo2rEzqasp7n.LiawGICCBfi8yandta', '9123456780', 'buyer', FALSE, FALSE, FALSE, NOW(), NOW()),
('Jane Smith', 'jane@example.com', '$2a$10$5SjR9BpyX9.AoukppeKo9uIo2rEzqasp7n.LiawGICCBfi8yandta', '9123456781', 'buyer', FALSE, FALSE, FALSE, NOW(), NOW()),
('Mike Johnson', 'mike@example.com', '$2a$10$5SjR9BpyX9.AoukppeKo9uIo2rEzqasp7n.LiawGICCBfi8yandta', '9123456782', 'buyer', FALSE, FALSE, FALSE, NOW(), NOW()),
('Sarah Williams', 'sarah@example.com', '$2a$10$5SjR9BpyX9.AoukppeKo9uIo2rEzqasp7n.LiawGICCBfi8yandta', '9123456783', 'buyer', FALSE, FALSE, FALSE, NOW(), NOW()),
('David Brown', 'david@example.com', '$2a$10$5SjR9BpyX9.AoukppeKo9uIo2rEzqasp7n.LiawGICCBfi8yandta', '9123456784', 'buyer', FALSE, FALSE, FALSE, NOW(), NOW());

-- =====================================================
-- Insert Properties
-- =====================================================
-- Note: sellerId references users table (sellers are IDs 2-6)

INSERT INTO properties (title, price, configuration, city, locality, state, budgetRange, possessionDate, amenities, sampleFlatVideoUrl, buildingVideoUrl, isPremium, status, sellerId, createdAt, updatedAt) VALUES
-- Approved Properties (Premium)
('Luxury 3BHK Apartment in Andheri', 8500000.00, '3BHK', 'Mumbai', 'Andheri West', 'Maharashtra', '80-90 Lakhs', '2024-12-31', 'Swimming Pool, Gym, Park, Clubhouse, Security', 'https://example.com/videos/sample-flat-1.mp4', 'https://example.com/videos/building-1.mp4', TRUE, 'approved', 2, NOW(), NOW()),
('Premium 2BHK with Sea View', 6500000.00, '2BHK', 'Mumbai', 'Worli', 'Maharashtra', '60-70 Lakhs', '2025-03-15', 'Swimming Pool, Gym, Sea View, Balcony', 'https://example.com/videos/sample-flat-2.mp4', 'https://example.com/videos/building-2.mp4', TRUE, 'approved', 2, NOW(), NOW()),

-- Approved Properties (Regular)
('Spacious 4BHK Villa in Whitefield', 12000000.00, '4BHK', 'Bangalore', 'Whitefield', 'Karnataka', '1.0-1.2 Crores', '2025-06-30', 'Garden, Parking, Security, Clubhouse', 'https://example.com/videos/sample-flat-3.mp4', 'https://example.com/videos/building-3.mp4', FALSE, 'approved', 3, NOW(), NOW()),
('Modern 2BHK Apartment', 4500000.00, '2BHK', 'Delhi', 'Dwarka', 'Delhi', '40-50 Lakhs', '2024-11-30', 'Gym, Park, Security, Power Backup', 'https://example.com/videos/sample-flat-4.mp4', 'https://example.com/videos/building-4.mp4', FALSE, 'approved', 3, NOW(), NOW()),
('Affordable 1BHK Starter Home', 2800000.00, '1BHK', 'Pune', 'Hinjewadi', 'Maharashtra', '25-30 Lakhs', '2025-01-31', 'Park, Security, Water Supply', 'https://example.com/videos/sample-flat-5.mp4', 'https://example.com/videos/building-5.mp4', FALSE, 'approved', 4, NOW(), NOW()),
('Luxury 5BHK Penthouse', 25000000.00, '5BHK', 'Mumbai', 'Bandra', 'Maharashtra', '2.0-2.5 Crores', '2025-09-30', 'Swimming Pool, Gym, Terrace, Security, Concierge', 'https://example.com/videos/sample-flat-6.mp4', 'https://example.com/videos/building-6.mp4', TRUE, 'approved', 2, NOW(), NOW()),
('Family 3BHK with Garden', 5500000.00, '3BHK', 'Bangalore', 'Koramangala', 'Karnataka', '50-60 Lakhs', '2025-04-15', 'Garden, Parking, Gym, Security', 'https://example.com/videos/sample-flat-7.mp4', 'https://example.com/videos/building-7.mp4', FALSE, 'approved', 3, NOW(), NOW()),

-- Pending Properties
('New Launch 2BHK Apartment', 4200000.00, '2BHK', 'Delhi', 'Noida', 'Uttar Pradesh', '40-45 Lakhs', '2025-08-31', 'Gym, Park, Security', 'https://example.com/videos/sample-flat-8.mp4', 'https://example.com/videos/building-8.mp4', FALSE, 'pending', 2, NOW(), NOW()),
('Premium Plot for Construction', 15000000.00, 'Plot', 'Mumbai', 'Thane', 'Maharashtra', '1.5 Crores', NULL, 'Corner Plot, Main Road, Clear Title', NULL, NULL, TRUE, 'pending', 3, NOW(), NOW()),

-- Rejected Property
('Rejected Property Example', 3000000.00, '2BHK', 'Pune', 'Hadapsar', 'Maharashtra', '30 Lakhs', '2025-12-31', 'Basic Amenities', NULL, NULL, FALSE, 'rejected', 4, NOW(), NOW());

-- =====================================================
-- Insert Appointments
-- =====================================================
-- Note: buyerId (7-11), sellerId (2-4), propertyId (1-10)

INSERT INTO appointments (type, scheduledAt, status, notes, buyerId, sellerId, propertyId, createdAt, updatedAt) VALUES
('video_call', DATE_ADD(NOW(), INTERVAL 2 DAY), 'scheduled', 'Interested in viewing the property. Please confirm the time.', 7, 2, 1, NOW(), NOW()),
('site_visit', DATE_ADD(NOW(), INTERVAL 5 DAY), 'scheduled', 'Would like to visit on weekend. Please arrange.', 8, 2, 2, NOW(), NOW()),
('video_call', DATE_ADD(NOW(), INTERVAL 1 DAY), 'scheduled', 'Quick virtual tour needed before site visit.', 7, 3, 3, NOW(), NOW()),
('site_visit', DATE_ADD(NOW(), INTERVAL 7 DAY), 'scheduled', 'Family visit. Need parking confirmation.', 9, 3, 4, NOW(), NOW()),
('video_call', DATE_ADD(NOW(), INTERVAL 3 DAY), 'completed', 'Already viewed. Very interested.', 10, 4, 5, DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 2 DAY)),
('site_visit', DATE_ADD(NOW(), INTERVAL 10 DAY), 'scheduled', 'Looking for investment property.', 11, 2, 6, NOW(), NOW()),
('video_call', DATE_ADD(NOW(), INTERVAL 1 DAY), 'cancelled', 'Found another property. Sorry for inconvenience.', 8, 3, 7, DATE_SUB(NOW(), INTERVAL 3 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY));

-- =====================================================
-- Insert Favorites
-- =====================================================
-- Note: buyerId (7-11), propertyId (1-10, only approved ones)

INSERT INTO favorites (buyerId, propertyId, createdAt, updatedAt) VALUES
(7, 1, NOW(), NOW()), -- John likes Luxury 3BHK
(7, 3, NOW(), NOW()), -- John likes 4BHK Villa
(8, 2, NOW(), NOW()), -- Jane likes Premium 2BHK
(8, 6, NOW(), NOW()), -- Jane likes 5BHK Penthouse
(9, 4, NOW(), NOW()), -- Mike likes Modern 2BHK
(9, 7, NOW(), NOW()), -- Mike likes Family 3BHK
(10, 5, NOW(), NOW()), -- Sarah likes Affordable 1BHK
(11, 1, NOW(), NOW()), -- David likes Luxury 3BHK
(11, 6, NOW(), NOW()); -- David likes 5BHK Penthouse

-- =====================================================
-- Insert Notifications
-- =====================================================

INSERT INTO notifications (type, title, message, isRead, emailSent, smsSent, whatsappSent, metadata, userId, createdAt, updatedAt) VALUES
-- Appointment Notifications
('appointment_scheduled', 'New Appointment Scheduled', CONCAT('You have a video call appointment scheduled for Luxury 3BHK Apartment in Andheri on ', DATE_FORMAT(DATE_ADD(NOW(), INTERVAL 2 DAY), '%Y-%m-%d %H:%i')), FALSE, TRUE, TRUE, TRUE, '{"appointmentId": 1, "propertyId": 1}', 7, NOW(), NOW()),
('appointment_scheduled', 'New Appointment Request', 'John Doe has requested a video call appointment for Luxury 3BHK Apartment in Andheri', FALSE, TRUE, TRUE, TRUE, '{"appointmentId": 1, "propertyId": 1}', 2, NOW(), NOW()),
('appointment_scheduled', 'New Appointment Scheduled', CONCAT('You have a site visit scheduled for Premium 2BHK with Sea View on ', DATE_FORMAT(DATE_ADD(NOW(), INTERVAL 5 DAY), '%Y-%m-%d %H:%i')), FALSE, TRUE, TRUE, TRUE, '{"appointmentId": 2, "propertyId": 2}', 8, NOW(), NOW()),
('appointment_cancelled', 'Appointment Cancelled', 'Your appointment for Family 3BHK with Garden has been cancelled', TRUE, TRUE, FALSE, FALSE, '{"appointmentId": 7, "propertyId": 7}', 8, DATE_SUB(NOW(), INTERVAL 1 DAY), DATE_SUB(NOW(), INTERVAL 1 DAY)),

-- Property Notifications
('property_approved', 'Property Approved', 'Your property "Luxury 3BHK Apartment in Andheri" has been approved and is now live.', FALSE, TRUE, FALSE, FALSE, '{"propertyId": 1}', 2, DATE_SUB(NOW(), INTERVAL 10 DAY), DATE_SUB(NOW(), INTERVAL 10 DAY)),
('property_approved', 'Property Approved', 'Your property "Premium 2BHK with Sea View" has been approved and is now live.', FALSE, TRUE, FALSE, FALSE, '{"propertyId": 2}', 2, DATE_SUB(NOW(), INTERVAL 8 DAY), DATE_SUB(NOW(), INTERVAL 8 DAY)),
('property_rejected', 'Property Rejected', 'Your property "Rejected Property Example" has been rejected. Please review and resubmit.', FALSE, TRUE, FALSE, FALSE, '{"propertyId": 10}', 4, DATE_SUB(NOW(), INTERVAL 5 DAY), DATE_SUB(NOW(), INTERVAL 5 DAY)),

-- Seller Notifications
('seller_approved', 'Seller Account Approved', 'Your seller account has been approved. You can now create property listings.', FALSE, TRUE, FALSE, FALSE, '{"userId": 2}', 2, DATE_SUB(NOW(), INTERVAL 15 DAY), DATE_SUB(NOW(), INTERVAL 15 DAY)),
('seller_approved', 'Seller Account Approved', 'Your seller account has been approved. You can now create property listings.', FALSE, TRUE, FALSE, FALSE, '{"userId": 3}', 3, DATE_SUB(NOW(), INTERVAL 12 DAY), DATE_SUB(NOW(), INTERVAL 12 DAY));

-- =====================================================
-- Data Insert Complete
-- =====================================================
SELECT 'Dummy data inserted successfully!' AS Status;
SELECT 
    (SELECT COUNT(*) FROM users) AS TotalUsers,
    (SELECT COUNT(*) FROM properties) AS TotalProperties,
    (SELECT COUNT(*) FROM appointments) AS TotalAppointments,
    (SELECT COUNT(*) FROM favorites) AS TotalFavorites,
    (SELECT COUNT(*) FROM notifications) AS TotalNotifications;


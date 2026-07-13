-- ============================================================
-- Eco Share Database
-- Platform Rental Peralatan Elektronik
-- ============================================================

-- Drop database jika sudah ada (opsional, hati-hati!)
-- DROP DATABASE IF EXISTS eco_share;

-- Buat database
CREATE DATABASE IF NOT EXISTS eco_share
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE eco_share;

-- ============================================================
-- Tabel: users
-- ============================================================
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  name VARCHAR(255) NOT NULL,
  role ENUM('admin', 'owner', 'renter') NOT NULL DEFAULT 'renter',
  phone VARCHAR(20) DEFAULT NULL,
  address TEXT DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- Tabel: items
-- ============================================================
CREATE TABLE IF NOT EXISTS items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  owner_id INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT DEFAULT NULL,
  category VARCHAR(100) NOT NULL,
  daily_rate DECIMAL(10, 2) NOT NULL,
  stock_total INT NOT NULL DEFAULT 1,
  stock_available INT NOT NULL DEFAULT 1,
  item_condition ENUM('excellent', 'good', 'fair') DEFAULT 'good',
  image_url VARCHAR(500) DEFAULT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- Tabel: rentals
-- ============================================================
CREATE TABLE IF NOT EXISTS rentals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  item_id INT NOT NULL,
  renter_id INT NOT NULL,
  owner_id INT NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  total_days INT NOT NULL,
  daily_rate DECIMAL(10, 2) NOT NULL,
  total_cost DECIMAL(10, 2) NOT NULL,
  status ENUM('pending', 'active', 'completed', 'cancelled') DEFAULT 'pending',
  payment_status ENUM('unpaid', 'paid', 'refunded') DEFAULT 'unpaid',
  notes TEXT DEFAULT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (item_id) REFERENCES items(id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (renter_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE,
  FOREIGN KEY (owner_id) REFERENCES users(id) ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- ============================================================
-- Indexes untuk performa
-- ============================================================

-- Users
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- Items
CREATE INDEX idx_items_owner_id ON items(owner_id);
CREATE INDEX idx_items_category ON items(category);
CREATE INDEX idx_items_active_stock ON items(is_active, stock_available);
CREATE INDEX idx_items_daily_rate ON items(daily_rate);

-- Rentals
CREATE INDEX idx_rentals_renter_id ON rentals(renter_id);
CREATE INDEX idx_rentals_owner_id ON rentals(owner_id);
CREATE INDEX idx_rentals_item_id ON rentals(item_id);
CREATE INDEX idx_rentals_status ON rentals(status);
CREATE INDEX idx_rentals_dates ON rentals(start_date, end_date);
CREATE INDEX idx_rentals_payment_status ON rentals(payment_status);

-- ============================================================
-- Sample Data
-- Password untuk semua akun: password123
-- ============================================================

-- Users (password: password123)
INSERT INTO users (email, password, name, role, phone, address) VALUES
  ('admin@eco.com', '$2a$10$BBofaSith3zmRq0sI7rpIuumf4nTBw1Gsc7tqtvq9oDdRyFwbi2e.', 'Admin Eco Share', 'admin', '081234567890', 'Jl. Admin No. 1, Jakarta'),
  ('owner@eco.com', '$2a$10$BBofaSith3zmRq0sI7rpIuumf4nTBw1Gsc7tqtvq9oDdRyFwbi2e.', 'Budi Santoso', 'owner', '081234567891', 'Jl. Pemilik No. 10, Bandung'),
  ('renter@eco.com', '$2a$10$BBofaSith3zmRq0sI7rpIuumf4nTBw1Gsc7tqtvq9oDdRyFwbi2e.', 'Siti Rahayu', 'renter', '081234567892', 'Jl. Penyewa No. 5, Surabaya');

-- Items (dimiliki oleh owner@eco.com, id = 2)
INSERT INTO items (owner_id, name, description, category, daily_rate, stock_total, stock_available, item_condition, image_url, is_active) VALUES
  (2, 'Kamera Canon EOS R5', 'Kamera mirrorless full-frame 45MP dengan video 8K. Cocok untuk foto profesional dan video cinematic.', 'kamera', 500000.00, 3, 2, 'excellent', 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800', TRUE),

  (2, 'MacBook Pro M3 14"', 'Laptop Apple MacBook Pro 14 inch dengan chip M3, RAM 18GB, SSD 512GB. Ideal untuk editing video dan desain.', 'laptop', 350000.00, 2, 2, 'excellent', 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800', TRUE),

  (2, 'DJI Mavic 3 Pro', 'Drone dengan kamera Hasselblad, sensor 4/3 CMOS, flight time 43 menit. Perfect untuk aerial photography.', 'drone', 400000.00, 2, 1, 'good', 'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=800', TRUE),

  (2, 'JBL EON715 Sound System', 'Speaker aktif 15 inch, power 1300W, Bluetooth. Cocok untuk event dan acara outdoor.', 'sound-system', 250000.00, 4, 4, 'good', 'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800', TRUE),

  (2, 'Godox SL150II Light', 'LED video light 150W dengan Bowens mount. Temperature warna 5600K, cocok untuk studio shooting.', 'lighting', 150000.00, 5, 5, 'excellent', 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=800', TRUE);

-- Rentals
INSERT INTO rentals (item_id, renter_id, owner_id, start_date, end_date, total_days, daily_rate, total_cost, status, payment_status, notes) VALUES
  (1, 3, 2, '2026-07-15', '2026-07-17', 3, 500000.00, 1500000.00, 'pending', 'unpaid', 'Untuk wedding photography'),

  (3, 3, 2, '2026-07-10', '2026-07-12', 3, 400000.00, 1200000.00, 'active', 'paid', 'Untuk pemindahan area proyek'),

  (5, 3, 2, '2026-07-01', '2026-07-03', 3, 150000.00, 450000.00, 'completed', 'paid', 'Sudah selesai, kondisi baik');

-- ============================================================
-- Query untuk verifikasi
-- ============================================================

-- Lihat semua users
-- SELECT id, email, name, role, created_at FROM users;

-- Lihat semua items beserta pemilik
-- SELECT i.id, i.name, i.category, i.daily_rate, u.name AS owner_name
-- FROM items i
-- JOIN users u ON i.owner_id = u.id;

-- Lihat semua rentals beserta item dan penyewa
-- SELECT r.id, i.name AS item_name, ru.name AS renter_name,
--        r.start_date, r.end_date, r.total_cost, r.status
-- FROM rentals r
-- JOIN items i ON r.item_id = i.id
-- JOIN users ru ON r.renter_id = ru.id;

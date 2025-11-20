-- init.sql

-- Ensure we are using the correct database
USE call_center_data_db;

-- 1. Create the 'users' table
CREATE TABLE users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role ENUM('admin', 'regular') NOT NULL DEFAULT 'regular',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 2. Create the 'audio_records' table
CREATE TABLE audio_records (
    record_id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    audio_file_path VARCHAR(255) NOT NULL,
    bangla_transcript TEXT NOT NULL,
    upload_timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
    status ENUM('pass', 'fail') NOT NULL DEFAULT 'pass',
    admin_checked_by INT,
    fail_reason VARCHAR(255),
    
    FOREIGN KEY (user_id) REFERENCES users(user_id),
    FOREIGN KEY (admin_checked_by) REFERENCES users(user_id)
);

-- 3. Insert initial users with the generated hashes
-- Password: YourSecretPassword
INSERT INTO users (username, password_hash, role) VALUES 
('superadmin', 'scrypt:32768:8:1$ySmbjPshbZWscB6E$9700006be4f4b559850c02b8b2a6d4c7d5b75d839ba8a7b0fda89d0f3bf6a1a8bc7bb13caefc1043e4f8f3c62c7da536b062b143125571db20f26bb2e9d82361', 'admin'),
('tester_user1', 'scrypt:32768:8:1$ySmbjPshbZWscB6E$9700006be4f4b559850c02b8b2a6d4c7d5b75d839ba8a7b0fda89d0f3bf6a1a8bc7bb13caefc1043e4f8f3c62c7da536b062b143125571db20f26bb2e9d82361', 'regular');


-- Create the database with utf8mb4 (emoji-friendly)
CREATE DATABASE IF NOT EXISTS mood_tracker
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;

-- Select the database to use
USE mood_tracker;

-- Create the users table with utf8mb4
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(50) NOT NULL
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Create the moods table with utf8mb4
CREATE TABLE IF NOT EXISTS moods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT,
    mood VARCHAR(20),
    note TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
) CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Insert a test user
INSERT INTO users (username, password) VALUES ('admin', 'admin123');

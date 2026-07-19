
CREATE DATABASE IF NOT EXISTS kucing_pedia;
USE kucing_pedia;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'user') DEFAULT 'user'
);

INSERT INTO users (username, password, role) VALUES
('admin', MD5('admin123'), 'admin'),
('user', MD5('user123'), 'user');

CREATE TABLE kucing (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nama VARCHAR(50),
    ras VARCHAR(50),
    umur INT
);

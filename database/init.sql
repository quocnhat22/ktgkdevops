CREATE DATABASE IF NOT EXISTS devops_db;

USE devops_db;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    mssv VARCHAR(20),
    class VARCHAR(20)
);
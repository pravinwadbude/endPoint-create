CREATE DATABASE myprojectdb;
USE myprojectdb;

CREATE TABLE users (
	id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    email VARCHAR(50) NOT NULL UNIQUE,
    phoneNumber VARCHAR (15) NOT NULL,
    address VARCHAR (100),
    password VARCHAR(50),
    confirmPassword  VARCHAR (50)
);

ALTER TABLE users CHANGE confrimPassword confirmPassword VARCHAR(20);
ALTER TABLE users MODIFY password VARCHAR(50) NOT NULL;
ALTER TABLE users MODIFY confirmPassword VARCHAR (50) NOT NULL;

DELETE FROM users WHERE id = 117;

INSERT INTO users(name, email, password) 
VALUES
('pravin', 'pravin@gmail.com', 'pravin123'),
('amit', 'amit@gmail.com', 'amit123'),
('Rahul', 'rahul@gmail.com', 'rahul123');

SELECT * FROM blacklisted_tokens;
SELECT * FROM users;
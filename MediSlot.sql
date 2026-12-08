
CREATE DATABASE MediSlot;
USE MediSlot;

CREATE TABLE Clients (
    client_id INT AUTO_INCREMENT PRIMARY KEY,
    full_name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    phone VARCHAR(10) NOT NULL,
    password_hash VARCHAR(255) NOT NULL
);

CREATE TABLE Services (
    service_id INT AUTO_INCREMENT PRIMARY KEY,
    service_name VARCHAR(100) NOT NULL,
    description VARCHAR(255)
);

CREATE TABLE Appointments (
    appointment_id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT NOT NULL,
    service_id INT NOT NULL,
    appointment_date DATE NOT NULL,
    appointment_time TIME NOT NULL,
    message TEXT,
    status ENUM('Confirmed', 'Cancelled')
        DEFAULT 'Confirmed',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (client_id)
        REFERENCES Clients(client_id),

    FOREIGN KEY (service_id)
        REFERENCES Services(service_id)
);

INSERT INTO Services (service_name, description)
VALUES
('General Consultation', 'General health checkup'),
('Heart Checkup', 'Cardiac health consultation'),
('Dental Care', 'Dental examination'),
('Eye Checkup', 'Eye examination');

SELECT * FROM Clients;
SELECT * FROM Services;
SELECT * FROM Appointments;

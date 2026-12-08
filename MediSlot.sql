
-- =====================================
-- MEDISLOT CLINIC APPOINTMENT SYSTEM
-- SQL DATABASE DEMONSTRATION
-- =====================================

CREATE DATABASE MediSlot;

USE MediSlot;

-- 1. USER TABLE

CREATE TABLE Users (
    userId INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    phone VARCHAR(10) NOT NULL,
    role ENUM('patient','doctor','admin')
    DEFAULT 'patient'
);

-- 2. DOCTOR TABLE

CREATE TABLE Doctors (
    doctorId INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100) NOT NULL,
    consultationFee DECIMAL(10,2) NOT NULL,
    isAvailable BOOLEAN DEFAULT TRUE
);

-- 3. APPOINTMENT TABLE

CREATE TABLE Appointments (
    appointmentNo VARCHAR(50) PRIMARY KEY,
    patientId INT NOT NULL,
    doctorId INT NOT NULL,
    appointmentDate DATE NOT NULL,
    timeSlot VARCHAR(10) NOT NULL,
    visitType ENUM('in-person','video')
    DEFAULT 'in-person',
    fee DECIMAL(10,2) NOT NULL,
    status ENUM(
        'booked',
        'checked-in',
        'in-consultation',
        'completed',
        'cancelled'
    ) DEFAULT 'booked',

    FOREIGN KEY (patientId)
    REFERENCES Users(userId),

    FOREIGN KEY (doctorId)
    REFERENCES Doctors(doctorId)
);

-- 4. INSERT DOCTORS

INSERT INTO Doctors
(name, specialization, consultationFee, isAvailable)
VALUES
('Dr. Patel', 'Cardiology', 500, TRUE),
('Dr. Shah', 'Dermatology', 700, TRUE),
('Dr. Mehta', 'Neurology', 800, FALSE);

-- 5. DISPLAY DOCTORS

SELECT * FROM Doctors;

-- 6. DISPLAY APPOINTMENTS

SELECT * FROM Appointments;

-- 7. DISPLAY PATIENTS

SELECT * FROM Users
WHERE role = 'patient';

-- 8. UPDATE APPOINTMENT STATUS

UPDATE Appointments
SET status = 'checked-in'
WHERE appointmentNo = 'MS1001';

-- 9. CANCEL APPOINTMENT

UPDATE Appointments
SET status = 'cancelled'
WHERE appointmentNo = 'MS1001';

-- 10. DISPLAY APPOINTMENTS WITH DOCTOR DETAILS

SELECT
    A.appointmentNo,
    U.name AS patientName,
    D.name AS doctorName,
    A.appointmentDate,
    A.timeSlot,
    A.visitType,
    A.fee,
    A.status
FROM Appointments A
JOIN Users U ON A.patientId = U.userId
JOIN Doctors D ON A.doctorId = D.doctorId;

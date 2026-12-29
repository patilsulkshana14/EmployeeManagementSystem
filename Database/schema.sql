-- EmployeeManagementDB Schema (MySQL)
-- Matches the EF Core migrations in Backend/EmployeeManagementAPI/Migrations/

CREATE DATABASE IF NOT EXISTS `EmployeeManagementDB`
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_general_ci;

USE `EmployeeManagementDB`;

-- Departments table
CREATE TABLE IF NOT EXISTS `Departments` (
    `Id` INT NOT NULL AUTO_INCREMENT,
    `Name` LONGTEXT CHARACTER SET utf8mb4 NOT NULL,
    `Description` LONGTEXT CHARACTER SET utf8mb4 NOT NULL,
    PRIMARY KEY (`Id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Employees table
CREATE TABLE IF NOT EXISTS `Employees` (
    `Id` INT NOT NULL AUTO_INCREMENT,
    `Name` LONGTEXT CHARACTER SET utf8mb4 NOT NULL,
    `Department` LONGTEXT CHARACTER SET utf8mb4 NOT NULL,
    `Designation` LONGTEXT CHARACTER SET utf8mb4 NOT NULL,
    `Email` LONGTEXT CHARACTER SET utf8mb4 NOT NULL,
    `PasswordHash` LONGTEXT CHARACTER SET utf8mb4 NOT NULL,
    `Role` LONGTEXT CHARACTER SET utf8mb4 NOT NULL,
    `ManagerId` INT NULL,
    PRIMARY KEY (`Id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Leaves table
CREATE TABLE IF NOT EXISTS `Leaves` (
    `Id` INT NOT NULL AUTO_INCREMENT,
    `EmployeeId` INT NOT NULL,
    `LeaveType` LONGTEXT CHARACTER SET utf8mb4 NOT NULL,
    `StartDate` DATETIME(6) NOT NULL,
    `EndDate` DATETIME(6) NOT NULL,
    `Reason` LONGTEXT CHARACTER SET utf8mb4 NOT NULL,
    `Status` LONGTEXT CHARACTER SET utf8mb4 NOT NULL,
    PRIMARY KEY (`Id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

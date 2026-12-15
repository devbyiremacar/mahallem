/*
  Mahallem – database schema (RECONSTRUCTED)

  The original database was lost after the internship. This schema was
  rebuilt from the column names used in the Web API, the stored procedures
  and the queries in this repository. Table and column names match the
  originals; data types, lengths and constraints are best guesses.
*/
IF DB_ID('MAHALLEM') IS NULL CREATE DATABASE MAHALLEM;
GO
USE MAHALLEM;
GO

CREATE TABLE Cities (
    CityID      INT           NOT NULL PRIMARY KEY,
    CityName    NVARCHAR(50)  NOT NULL
);

CREATE TABLE Districts (
    DistrictID   INT           NOT NULL PRIMARY KEY,
    DistrictName NVARCHAR(100) NOT NULL,
    CityID       INT           NOT NULL REFERENCES Cities(CityID)
);

CREATE TABLE Neighborhoods (
    NeighborhoodID   INT IDENTITY(1,1) PRIMARY KEY,
    NeighborhoodName NVARCHAR(100) NOT NULL,
    DistrictID       INT           NOT NULL REFERENCES Districts(DistrictID)
);

CREATE TABLE Sellers (
    SellerID       INT IDENTITY(1,1) PRIMARY KEY,
    Name           NVARCHAR(50)  NOT NULL,
    Surname        NVARCHAR(50)  NOT NULL,
    Phone          NVARCHAR(20)  NULL,
    Address        NVARCHAR(250) NULL,
    CityID         INT NULL REFERENCES Cities(CityID),
    DistrictID     INT NULL REFERENCES Districts(DistrictID),
    NeighborhoodID INT NULL REFERENCES Neighborhoods(NeighborhoodID),
    Neighborhood   NVARCHAR(100) NULL,
    RegisterDate   DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    silinmis       BIT NOT NULL DEFAULT 0   -- soft delete flag ("deleted")
);

CREATE TABLE Products (
    ProductID   INT IDENTITY(1,1) PRIMARY KEY,
    SellerID    INT           NOT NULL REFERENCES Sellers(SellerID),
    ProductName NVARCHAR(100) NOT NULL,
    Category    NVARCHAR(50)  NULL,
    Price       DECIMAL(10,2) NOT NULL,
    ImageUrl    NVARCHAR(500) NULL,
    IsApproved  BIT NOT NULL DEFAULT 0,
    CreatedAt   DATETIME2 NOT NULL DEFAULT SYSUTCDATETIME(),
    silinmis    BIT NOT NULL DEFAULT 0   -- soft delete flag ("deleted")
);
GO

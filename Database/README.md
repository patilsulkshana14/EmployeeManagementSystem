# Database Tier (Data Layer)

This folder represents the **Data Tier** of the Employee Management System (`EmployeeManagementDB` on MySQL).

## Files
- `schema.sql` — MySQL DDL script matching the Entity Framework Core migrations for the `Departments`, `Employees`, and `Leaves` tables.

## How This Tier Connects to the Backend
- The backend uses **Entity Framework Core (Pomelo MySQL)** with `ApplicationDbContext` (`Backend/EmployeeManagement/Data/ApplicationDbContext.cs`).
- EF Core migrations live inside the backend project (`Backend/EmployeeManagement/Migrations/`) so `dotnet ef database update` works out of the box.
- Connection string name: `DefaultConnection` in `Backend/EmployeeManagement/appsettings.json` (copy from `appsettings.example.json`).

## Setup Options

### Option 1: Apply EF Core Migrations (Recommended)
```powershell
cd ..\Backend\EmployeeManagement
dotnet ef database update
```

### Option 2: Run SQL Script Manually
Execute `schema.sql` in MySQL Workbench or the MySQL CLI to create `EmployeeManagementDB` and its tables directly.

## Tables
| Table | Columns |
| :--- | :--- |
| `Departments` | `Id`, `Name`, `Description` |
| `Employees` | `Id`, `Name`, `Department`, `Designation`, `Email`, `PasswordHash`, `Role`, `ManagerId` |
| `Leaves` | `Id`, `EmployeeId`, `LeaveType`, `StartDate`, `EndDate`, `Reason`, `Status` |

# Employee Management System — 3-Tier Architecture

The project is organized into **3 top-level tier folders**:

```text
EmployeeManagementSystem/
├── Frontend/                  # Tier 1: Presentation Tier (React + Vite UI)
│   └── employee-management-ui/
├── Backend/                   # Tier 2: Application / Business Logic Tier (ASP.NET Core Web API)
│   └── EmployeeManagement/
│       ├── Controllers/       # HTTP endpoints (delegates to Services)
│       ├── Services/          # Business logic & validation (delegates to Repositories)
│       ├── Repositories/      # Data access (encapsulates ApplicationDbContext)
│       ├── DTOs/              # Request & response contracts
│       ├── Models/            # Entity models
│       ├── Data/              # ApplicationDbContext
│       └── Migrations/        # EF Core migrations
└── Database/                  # Tier 3: Data Tier (MySQL)
    ├── schema.sql             # Database & table creation script
    └── README.md              # Database setup & schema reference
```

## Request Flow
```text
Frontend (React :5173)  ──HTTP/JSON──▶  Backend (ASP.NET Core :5043)  ──EF Core──▶  Database (MySQL: EmployeeManagementDB)
```

## Configuration
Copy `Backend/EmployeeManagement/appsettings.example.json` to `Backend/EmployeeManagement/appsettings.json` and fill in your local MySQL credentials and JWT signing key. (`appsettings.json` is gitignored so secrets are never committed.)

## Running the Project
1. **Database**: Ensure MySQL is running and `EmployeeManagementDB` is created (see `Database/README.md`).
2. **Backend**:
   ```powershell
   cd Backend\EmployeeManagement
   dotnet run
   ```
3. **Frontend**:
   ```powershell
   cd Frontend\employee-management-ui
   npm run dev
   ```

namespace EmployeeManagementAPI.Models;

public class Employee
{
    public int Id { get; set; }
    public string Name { get; set; }
    public string Department { get; set; }
    public string Designation { get; set; }

    public string Email { get; set; }

    public string PasswordHash { get; set; }

    public string Role { get; set; } = "Employee";

    public int? ManagerId { get; set; }
}

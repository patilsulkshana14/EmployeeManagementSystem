using EmployeeManagementAPI.Data;
using EmployeeManagementAPI.Models;
using EmployeeManagementAPI.Repositories.Interfaces;

namespace EmployeeManagementAPI.Repositories;

public class EmployeeRepository : IEmployeeRepository
{
    private readonly ApplicationDbContext _context;

    public EmployeeRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public List<Employee> GetAll()
    {
        return _context.Employees.ToList();
    }

    public Employee? GetById(int id)
    {
        return _context.Employees.FirstOrDefault(e => e.Id == id);
    }

    public Employee? GetByEmail(string email)
    {
        return _context.Employees.FirstOrDefault(e => e.Email == email);
    }

    public Employee? GetManagerById(int managerId)
    {
        return _context.Employees.FirstOrDefault(e => e.Id == managerId && e.Role == "Manager");
    }

    public List<Employee> GetTeamByManagerId(int managerId)
    {
        return _context.Employees
            .Where(e => e.ManagerId == managerId && e.Role == "Employee")
            .ToList();
    }

    public bool ExistsByEmail(string email)
    {
        return _context.Employees.Any(e => e.Email == email);
    }

    public Employee Add(Employee employee)
    {
        _context.Employees.Add(employee);
        return employee;
    }

    public void Update(Employee employee)
    {
        _context.Employees.Update(employee);
    }

    public void Delete(Employee employee)
    {
        _context.Employees.Remove(employee);
    }

    public void SaveChanges()
    {
        _context.SaveChanges();
    }
}

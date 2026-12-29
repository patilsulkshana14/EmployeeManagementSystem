using EmployeeManagementAPI.Data;
using EmployeeManagementAPI.Models;
using EmployeeManagementAPI.Repositories.Interfaces;

namespace EmployeeManagementAPI.Repositories;

public class DepartmentRepository : IDepartmentRepository
{
    private readonly ApplicationDbContext _context;

    public DepartmentRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public List<Department> GetAll()
    {
        return _context.Departments.ToList();
    }

    public Department? GetById(int id)
    {
        return _context.Departments.Find(id);
    }

    public Department Add(Department department)
    {
        _context.Departments.Add(department);
        return department;
    }

    public void Update(Department department)
    {
        _context.Departments.Update(department);
    }

    public void Delete(Department department)
    {
        _context.Departments.Remove(department);
    }

    public void SaveChanges()
    {
        _context.SaveChanges();
    }
}

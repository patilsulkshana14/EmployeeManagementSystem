using EmployeeManagementAPI.Models;

namespace EmployeeManagementAPI.Repositories.Interfaces;

public interface IDepartmentRepository
{
    List<Department> GetAll();
    Department? GetById(int id);
    Department Add(Department department);
    void Update(Department department);
    void Delete(Department department);
    void SaveChanges();
}

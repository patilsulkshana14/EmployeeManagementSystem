using EmployeeManagementAPI.Models;

namespace EmployeeManagementAPI.Repositories.Interfaces;

public interface IEmployeeRepository
{
    List<Employee> GetAll();
    Employee? GetById(int id);
    Employee? GetByEmail(string email);
    Employee? GetManagerById(int managerId);
    List<Employee> GetTeamByManagerId(int managerId);
    bool ExistsByEmail(string email);
    Employee Add(Employee employee);
    void Update(Employee employee);
    void Delete(Employee employee);
    void SaveChanges();
}

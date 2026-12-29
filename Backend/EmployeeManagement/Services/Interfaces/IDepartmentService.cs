using EmployeeManagementAPI.Models;

namespace EmployeeManagementAPI.Services.Interfaces;

public interface IDepartmentService
{
    List<Department> GetAllDepartments();
    ServiceResult<Department> AddDepartment(Department department);
    ServiceResult<Department> UpdateDepartment(int id, Department request);
    ServiceResult<string> DeleteDepartment(int id);
}

using EmployeeManagementAPI.Models;
using EmployeeManagementAPI.Repositories.Interfaces;
using EmployeeManagementAPI.Services.Interfaces;

namespace EmployeeManagementAPI.Services;

public class DepartmentService : IDepartmentService
{
    private readonly IDepartmentRepository _departmentRepository;

    public DepartmentService(IDepartmentRepository departmentRepository)
    {
        _departmentRepository = departmentRepository;
    }

    public List<Department> GetAllDepartments()
    {
        return _departmentRepository.GetAll();
    }

    public ServiceResult<Department> AddDepartment(Department department)
    {
        if (string.IsNullOrWhiteSpace(department.Name))
        {
            return ServiceResult<Department>.BadRequest("Department name is required.");
        }

        _departmentRepository.Add(department);
        _departmentRepository.SaveChanges();

        return ServiceResult<Department>.Ok(department);
    }

    public ServiceResult<Department> UpdateDepartment(int id, Department request)
    {
        var department = _departmentRepository.GetById(id);

        if (department == null)
        {
            return ServiceResult<Department>.NotFound("Department not found");
        }

        if (string.IsNullOrWhiteSpace(request.Name))
        {
            return ServiceResult<Department>.BadRequest("Department name is required");
        }

        department.Name = request.Name;
        department.Description = request.Description;

        _departmentRepository.SaveChanges();

        return ServiceResult<Department>.Ok(department);
    }

    public ServiceResult<string> DeleteDepartment(int id)
    {
        var department = _departmentRepository.GetById(id);

        if (department == null)
        {
            return ServiceResult<string>.NotFound("Department not found");
        }

        _departmentRepository.Delete(department);
        _departmentRepository.SaveChanges();

        return ServiceResult<string>.Ok("Department deleted successfully");
    }
}

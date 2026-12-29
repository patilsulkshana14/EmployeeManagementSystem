using EmployeeManagementAPI.DTOs;
using EmployeeManagementAPI.Models;
using EmployeeManagementAPI.Repositories.Interfaces;
using EmployeeManagementAPI.Services.Interfaces;

namespace EmployeeManagementAPI.Services;

public class EmployeeService : IEmployeeService
{
    private readonly IEmployeeRepository _employeeRepository;

    public EmployeeService(IEmployeeRepository employeeRepository)
    {
        _employeeRepository = employeeRepository;
    }

    public List<Employee> GetAllEmployees()
    {
        return _employeeRepository.GetAll();
    }

    public Employee? GetEmployeeById(int id)
    {
        return _employeeRepository.GetById(id);
    }

    public Employee AddEmployee(Employee employee)
    {
        _employeeRepository.Add(employee);
        _employeeRepository.SaveChanges();
        return employee;
    }

    public ServiceResult<Employee> UpdateEmployee(int id, EmployeeUpdateDTO request)
    {
        var employee = _employeeRepository.GetById(id);

        if (employee == null)
        {
            return ServiceResult<Employee>.NotFound();
        }

        employee.Name = request.Name;
        employee.Department = request.Department;
        employee.Designation = request.Designation;

        _employeeRepository.SaveChanges();

        return ServiceResult<Employee>.Ok(employee);
    }

    public ServiceResult<string> DeleteEmployee(int id)
    {
        var employee = _employeeRepository.GetById(id);

        if (employee == null)
        {
            return ServiceResult<string>.NotFound();
        }

        _employeeRepository.Delete(employee);
        _employeeRepository.SaveChanges();

        return ServiceResult<string>.Ok("Employee deleted successfully");
    }

    public ServiceResult<EmployeeProfileDTO> UpdateEmployeeProfile(int id, EmployeeProfileDTO request)
    {
        var employee = _employeeRepository.GetById(id);

        if (employee == null)
        {
            return ServiceResult<EmployeeProfileDTO>.NotFound("Employee not found");
        }

        employee.Name = request.Name;
        employee.Department = request.Department;
        employee.Designation = request.Designation;

        _employeeRepository.SaveChanges();

        return ServiceResult<EmployeeProfileDTO>.Ok(new EmployeeProfileDTO
        {
            Name = employee.Name,
            Email = employee.Email,
            Department = employee.Department,
            Designation = employee.Designation
        });
    }

    public ServiceResult<string> AssignManager(int id, ManagerAssignmentDTO request)
    {
        var employee = _employeeRepository.GetById(id);

        if (employee == null)
        {
            return ServiceResult<string>.NotFound("Employee not found");
        }

        var manager = _employeeRepository.GetById(request.ManagerId);

        if (manager == null || manager.Role != "Manager")
        {
            return ServiceResult<string>.BadRequest("Invalid manager");
        }

        if (employee.Id == manager.Id)
        {
            return ServiceResult<string>.BadRequest("Employee cannot be their own manager");
        }

        employee.ManagerId = manager.Id;
        _employeeRepository.SaveChanges();

        return ServiceResult<string>.Ok("Manager assigned successfully");
    }

    public ServiceResult<List<TeamMemberDTO>> GetManagerTeam(int managerId)
    {
        var manager = _employeeRepository.GetManagerById(managerId);

        if (manager == null)
        {
            return ServiceResult<List<TeamMemberDTO>>.NotFound("Manager not found");
        }

        var team = _employeeRepository.GetTeamByManagerId(managerId)
            .Select(e => new TeamMemberDTO
            {
                Id = e.Id,
                Name = e.Name,
                Email = e.Email,
                Department = e.Department,
                Designation = e.Designation
            })
            .ToList();

        return ServiceResult<List<TeamMemberDTO>>.Ok(team);
    }
}

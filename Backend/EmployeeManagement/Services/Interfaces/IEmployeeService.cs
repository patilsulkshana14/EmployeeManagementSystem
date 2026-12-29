using EmployeeManagementAPI.DTOs;
using EmployeeManagementAPI.Models;

namespace EmployeeManagementAPI.Services.Interfaces;

public interface IEmployeeService
{
    List<Employee> GetAllEmployees();
    Employee? GetEmployeeById(int id);
    Employee AddEmployee(Employee employee);
    ServiceResult<Employee> UpdateEmployee(int id, EmployeeUpdateDTO request);
    ServiceResult<string> DeleteEmployee(int id);
    ServiceResult<EmployeeProfileDTO> UpdateEmployeeProfile(int id, EmployeeProfileDTO request);
    ServiceResult<string> AssignManager(int id, ManagerAssignmentDTO request);
    ServiceResult<List<TeamMemberDTO>> GetManagerTeam(int managerId);
}

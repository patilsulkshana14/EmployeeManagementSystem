using EmployeeManagementAPI.DTOs;
using EmployeeManagementAPI.Models;

namespace EmployeeManagementAPI.Repositories.Interfaces;

public interface ILeaveRepository
{
    Leave Add(Leave leave);
    Leave? GetById(int id);
    List<Leave> GetByEmployeeId(int employeeId);
    List<LeaveDetailDTO> GetAllWithEmployeeDetails();
    List<LeaveDetailDTO> GetByManagerIdWithEmployeeDetails(int managerId);
    void Update(Leave leave);
    void SaveChanges();
}

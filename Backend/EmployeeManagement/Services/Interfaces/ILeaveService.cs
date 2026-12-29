using EmployeeManagementAPI.DTOs;
using EmployeeManagementAPI.Models;

namespace EmployeeManagementAPI.Services.Interfaces;

public interface ILeaveService
{
    Leave ApplyLeave(LeaveRequestDTO request);
    List<Leave> GetEmployeeLeaves(int employeeId);
    List<LeaveDetailDTO> GetAllLeaves();
    ServiceResult<List<LeaveDetailDTO>> GetManagerLeaves(int managerId);
    ServiceResult<string> UpdateLeaveStatus(int id, LeaveStatusDTO request);
}

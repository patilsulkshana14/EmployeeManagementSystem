using EmployeeManagementAPI.DTOs;
using EmployeeManagementAPI.Models;
using EmployeeManagementAPI.Repositories.Interfaces;
using EmployeeManagementAPI.Services.Interfaces;

namespace EmployeeManagementAPI.Services;

public class LeaveService : ILeaveService
{
    private readonly ILeaveRepository _leaveRepository;
    private readonly IEmployeeRepository _employeeRepository;

    public LeaveService(ILeaveRepository leaveRepository, IEmployeeRepository employeeRepository)
    {
        _leaveRepository = leaveRepository;
        _employeeRepository = employeeRepository;
    }

    public Leave ApplyLeave(LeaveRequestDTO request)
    {
        var leave = new Leave
        {
            EmployeeId = request.EmployeeId,
            LeaveType = request.LeaveType,
            StartDate = request.StartDate,
            EndDate = request.EndDate,
            Reason = request.Reason,
            Status = "Pending"
        };

        _leaveRepository.Add(leave);
        _leaveRepository.SaveChanges();

        return leave;
    }

    public List<Leave> GetEmployeeLeaves(int employeeId)
    {
        return _leaveRepository.GetByEmployeeId(employeeId);
    }

    public List<LeaveDetailDTO> GetAllLeaves()
    {
        return _leaveRepository.GetAllWithEmployeeDetails();
    }

    public ServiceResult<List<LeaveDetailDTO>> GetManagerLeaves(int managerId)
    {
        var manager = _employeeRepository.GetManagerById(managerId);

        if (manager == null)
        {
            return ServiceResult<List<LeaveDetailDTO>>.NotFound("Manager not found");
        }

        var leaves = _leaveRepository.GetByManagerIdWithEmployeeDetails(managerId);
        return ServiceResult<List<LeaveDetailDTO>>.Ok(leaves);
    }

    public ServiceResult<string> UpdateLeaveStatus(int id, LeaveStatusDTO request)
    {
        var leave = _leaveRepository.GetById(id);

        if (leave == null)
        {
            return ServiceResult<string>.NotFound("Leave request not found");
        }

        if (request.Status != "Approved" && request.Status != "Rejected")
        {
            return ServiceResult<string>.BadRequest("Invalid leave status");
        }

        leave.Status = request.Status;
        _leaveRepository.SaveChanges();

        return ServiceResult<string>.Ok(leave.Status);
    }
}

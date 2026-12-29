using EmployeeManagementAPI.Data;
using EmployeeManagementAPI.DTOs;
using EmployeeManagementAPI.Models;
using EmployeeManagementAPI.Repositories.Interfaces;

namespace EmployeeManagementAPI.Repositories;

public class LeaveRepository : ILeaveRepository
{
    private readonly ApplicationDbContext _context;

    public LeaveRepository(ApplicationDbContext context)
    {
        _context = context;
    }

    public Leave Add(Leave leave)
    {
        _context.Leaves.Add(leave);
        return leave;
    }

    public Leave? GetById(int id)
    {
        return _context.Leaves.Find(id);
    }

    public List<Leave> GetByEmployeeId(int employeeId)
    {
        return _context.Leaves
            .Where(l => l.EmployeeId == employeeId)
            .OrderByDescending(l => l.Id)
            .ToList();
    }

    public List<LeaveDetailDTO> GetAllWithEmployeeDetails()
    {
        return (from l in _context.Leaves
                join e in _context.Employees
                on l.EmployeeId equals e.Id
                orderby l.Id descending
                select new LeaveDetailDTO
                {
                    Id = l.Id,
                    EmployeeId = l.EmployeeId,
                    EmployeeName = e.Name,
                    Department = e.Department,
                    Designation = e.Designation,
                    LeaveType = l.LeaveType,
                    StartDate = l.StartDate,
                    EndDate = l.EndDate,
                    Reason = l.Reason,
                    Status = l.Status
                }).ToList();
    }

    public List<LeaveDetailDTO> GetByManagerIdWithEmployeeDetails(int managerId)
    {
        return (from l in _context.Leaves
                join e in _context.Employees
                on l.EmployeeId equals e.Id
                where e.ManagerId == managerId
                orderby l.Id descending
                select new LeaveDetailDTO
                {
                    Id = l.Id,
                    EmployeeId = l.EmployeeId,
                    EmployeeName = e.Name,
                    Department = e.Department,
                    Designation = e.Designation,
                    LeaveType = l.LeaveType,
                    StartDate = l.StartDate,
                    EndDate = l.EndDate,
                    Reason = l.Reason,
                    Status = l.Status
                }).ToList();
    }

    public void Update(Leave leave)
    {
        _context.Leaves.Update(leave);
    }

    public void SaveChanges()
    {
        _context.SaveChanges();
    }
}

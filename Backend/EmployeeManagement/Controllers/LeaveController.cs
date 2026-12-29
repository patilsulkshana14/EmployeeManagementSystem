using EmployeeManagementAPI.DTOs;
using EmployeeManagementAPI.Services;
using EmployeeManagementAPI.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class LeaveController : ControllerBase
{
    private readonly ILeaveService _leaveService;

    public LeaveController(ILeaveService leaveService)
    {
        _leaveService = leaveService;
    }

    // Employee applies for leave
    [HttpPost]
    public IActionResult ApplyLeave([FromBody] LeaveRequestDTO request)
    {
        var leave = _leaveService.ApplyLeave(request);
        return Ok(leave);
    }

    // Employee views their leave applications
    [HttpGet("employee/{employeeId}")]
    public IActionResult GetEmployeeLeaves(int employeeId)
    {
        var leaves = _leaveService.GetEmployeeLeaves(employeeId);
        return Ok(leaves);
    }

    // Manager views all leave applications
    [HttpGet]
    public IActionResult GetAllLeaves()
    {
        var leaves = _leaveService.GetAllLeaves();
        return Ok(leaves);
    }

    // Manager views leave requests from their assigned team only
    [HttpGet("manager/{managerId:int}")]
    public IActionResult GetManagerLeaves(int managerId)
    {
        var result = _leaveService.GetManagerLeaves(managerId);

        return result.Status switch
        {
            ServiceStatus.NotFound => NotFound(result.ErrorMessage),
            _ => Ok(result.Data)
        };
    }

    // Manager approves or rejects leave
    [HttpPut("{id}/status")]
    public IActionResult UpdateLeaveStatus(int id, [FromBody] LeaveStatusDTO request)
    {
        var result = _leaveService.UpdateLeaveStatus(id, request);

        return result.Status switch
        {
            ServiceStatus.NotFound => NotFound(result.ErrorMessage),
            ServiceStatus.BadRequest => BadRequest(result.ErrorMessage),
            _ => Ok(new
            {
                message = "Leave status updated successfully",
                status = result.Data
            })
        };
    }
}

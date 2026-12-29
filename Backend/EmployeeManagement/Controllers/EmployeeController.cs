using EmployeeManagementAPI.DTOs;
using EmployeeManagementAPI.Models;
using EmployeeManagementAPI.Services;
using EmployeeManagementAPI.Services.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class EmployeeController : ControllerBase
{
    private readonly IEmployeeService _employeeService;

    public EmployeeController(IEmployeeService employeeService)
    {
        _employeeService = employeeService;
    }

    [HttpGet]
    public IActionResult GetEmployees()
    {
        var employees = _employeeService.GetAllEmployees();
        return Ok(employees);
    }

    [HttpGet("{id:int}")]
    public IActionResult GetEmployeeById(int id)
    {
        var emp = _employeeService.GetEmployeeById(id);
        if (emp == null)
        {
            return NotFound();
        }
        return Ok(emp);
    }

    [HttpPost]
    public IActionResult AddEmployee([FromBody] Employee employee)
    {
        var created = _employeeService.AddEmployee(employee);

        return CreatedAtAction(
            nameof(GetEmployeeById),
            new { id = created.Id },
            created
        );
    }

    [HttpPut("{id}")]
    public IActionResult UpdateEmployee(int id, [FromBody] EmployeeUpdateDTO request)
    {
        var result = _employeeService.UpdateEmployee(id, request);

        return result.Status switch
        {
            ServiceStatus.NotFound => NotFound(),
            _ => Ok(result.Data)
        };
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteEmployee(int id)
    {
        var result = _employeeService.DeleteEmployee(id);

        return result.Status switch
        {
            ServiceStatus.NotFound => NotFound(),
            _ => Ok(result.Data)
        };
    }

    [HttpPut("profile/{id}")]
    public IActionResult UpdateEmployeeProfile(int id, [FromBody] EmployeeProfileDTO request)
    {
        var result = _employeeService.UpdateEmployeeProfile(id, request);

        return result.Status switch
        {
            ServiceStatus.NotFound => NotFound(result.ErrorMessage),
            _ => Ok(result.Data)
        };
    }

    [HttpGet("profile-test")]
    [AllowAnonymous]
    public IActionResult ProfileTest()
    {
        return Ok("Profile API is working");
    }

    [HttpGet("manager-test")]
    public IActionResult ManagerTest()
    {
        return Ok("Manager route is working");
    }

    [HttpPut("{id}/assign-manager")]
    public IActionResult AssignManager(int id, [FromBody] ManagerAssignmentDTO request)
    {
        var result = _employeeService.AssignManager(id, request);

        return result.Status switch
        {
            ServiceStatus.NotFound => NotFound(result.ErrorMessage),
            ServiceStatus.BadRequest => BadRequest(result.ErrorMessage),
            _ => Ok(result.Data)
        };
    }

    [HttpGet("manager/{managerId:int}/team")]
    public IActionResult GetManagerTeam(int managerId)
    {
        var result = _employeeService.GetManagerTeam(managerId);

        return result.Status switch
        {
            ServiceStatus.NotFound => NotFound(result.ErrorMessage),
            _ => Ok(result.Data)
        };
    }
}

using EmployeeManagementAPI.Models;
using EmployeeManagementAPI.Services;
using EmployeeManagementAPI.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DepartmentController : ControllerBase
{
    private readonly IDepartmentService _departmentService;

    public DepartmentController(IDepartmentService departmentService)
    {
        _departmentService = departmentService;
    }

    // Get all departments
    [HttpGet]
    public IActionResult GetDepartments()
    {
        var departments = _departmentService.GetAllDepartments();
        return Ok(departments);
    }

    // Add department
    [HttpPost]
    public IActionResult AddDepartment([FromBody] Department department)
    {
        var result = _departmentService.AddDepartment(department);

        return result.Status switch
        {
            ServiceStatus.BadRequest => BadRequest(result.ErrorMessage),
            _ => Ok(result.Data)
        };
    }

    [HttpPut("{id}")]
    public IActionResult UpdateDepartment(int id, [FromBody] Department request)
    {
        var result = _departmentService.UpdateDepartment(id, request);

        return result.Status switch
        {
            ServiceStatus.NotFound => NotFound(result.ErrorMessage),
            ServiceStatus.BadRequest => BadRequest(result.ErrorMessage),
            _ => Ok(result.Data)
        };
    }

    [HttpDelete("{id}")]
    public IActionResult DeleteDepartment(int id)
    {
        var result = _departmentService.DeleteDepartment(id);

        return result.Status switch
        {
            ServiceStatus.NotFound => NotFound(result.ErrorMessage),
            _ => Ok(result.Data)
        };
    }
}

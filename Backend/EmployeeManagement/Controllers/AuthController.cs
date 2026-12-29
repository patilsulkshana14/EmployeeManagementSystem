using EmployeeManagementAPI.DTOs;
using EmployeeManagementAPI.Services;
using EmployeeManagementAPI.Services.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EmployeeManagementAPI.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    [HttpPost("register")]
    public IActionResult Register([FromBody] RegisterRequest request)
    {
        var result = _authService.Register(request);

        return result.Status switch
        {
            ServiceStatus.BadRequest => BadRequest(result.ErrorMessage),
            _ => Ok(result.Data)
        };
    }

    [HttpPost("login")]
    public IActionResult Login([FromBody] LoginRequest request)
    {
        var result = _authService.Login(request);

        return result.Status switch
        {
            ServiceStatus.Unauthorized => Unauthorized(result.ErrorMessage),
            _ => Ok(result.Data)
        };
    }
}

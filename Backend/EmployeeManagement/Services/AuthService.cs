using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using EmployeeManagementAPI.DTOs;
using EmployeeManagementAPI.Models;
using EmployeeManagementAPI.Repositories.Interfaces;
using EmployeeManagementAPI.Services.Interfaces;
using Microsoft.AspNetCore.Identity;
using Microsoft.IdentityModel.Tokens;

namespace EmployeeManagementAPI.Services;

public class AuthService : IAuthService
{
    private readonly IEmployeeRepository _employeeRepository;
    private readonly IConfiguration _configuration;
    private readonly PasswordHasher<Employee> _passwordHasher;

    public AuthService(IEmployeeRepository employeeRepository, IConfiguration configuration)
    {
        _employeeRepository = employeeRepository;
        _configuration = configuration;
        _passwordHasher = new PasswordHasher<Employee>();
    }

    public ServiceResult<string> Register(RegisterRequest request)
    {
        if (_employeeRepository.ExistsByEmail(request.Email))
        {
            return ServiceResult<string>.BadRequest("Email already registered");
        }

        var employee = new Employee
        {
            Name = request.Name,
            Email = request.Email,
            Department = request.Department,
            Designation = request.Designation,
            Role = "Employee"
        };

        employee.PasswordHash = _passwordHasher.HashPassword(employee, request.Password);

        _employeeRepository.Add(employee);
        _employeeRepository.SaveChanges();

        return ServiceResult<string>.Ok("Employee registered successfully");
    }

    public ServiceResult<LoginResponseDTO> Login(LoginRequest request)
    {
        var employee = _employeeRepository.GetByEmail(request.Email);

        if (employee == null)
        {
            return ServiceResult<LoginResponseDTO>.Unauthorized("Invalid email or password");
        }

        var verificationResult = _passwordHasher.VerifyHashedPassword(
            employee,
            employee.PasswordHash,
            request.Password
        );

        if (verificationResult == PasswordVerificationResult.Failed)
        {
            return ServiceResult<LoginResponseDTO>.Unauthorized("Invalid email or password");
        }

        var token = GenerateJwtToken(employee);

        return ServiceResult<LoginResponseDTO>.Ok(new LoginResponseDTO
        {
            Message = "Login successful",
            Token = token,
            Id = employee.Id,
            Name = employee.Name,
            Role = employee.Role
        });
    }

    private string GenerateJwtToken(Employee employee)
    {
        var claims = new[]
        {
            new Claim(ClaimTypes.NameIdentifier, employee.Id.ToString()),
            new Claim(ClaimTypes.Name, employee.Name),
            new Claim(ClaimTypes.Email, employee.Email),
            new Claim(ClaimTypes.Role, employee.Role)
        };

        var key = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(_configuration["Jwt:Key"]!)
        );

        var credentials = new SigningCredentials(
            key,
            SecurityAlgorithms.HmacSha256
        );

        var token = new JwtSecurityToken(
            issuer: _configuration["Jwt:Issuer"],
            audience: _configuration["Jwt:Audience"],
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(
                Convert.ToDouble(_configuration["Jwt:ExpiryMinutes"])
            ),
            signingCredentials: credentials
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }
}

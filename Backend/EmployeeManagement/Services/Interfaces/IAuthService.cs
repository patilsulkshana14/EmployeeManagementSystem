using EmployeeManagementAPI.DTOs;

namespace EmployeeManagementAPI.Services.Interfaces;

public interface IAuthService
{
    ServiceResult<string> Register(RegisterRequest request);
    ServiceResult<LoginResponseDTO> Login(LoginRequest request);
}

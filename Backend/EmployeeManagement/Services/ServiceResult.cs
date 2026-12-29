namespace EmployeeManagementAPI.Services;

public enum ServiceStatus
{
    Ok,
    BadRequest,
    Unauthorized,
    NotFound
}

public class ServiceResult<T>
{
    public ServiceStatus Status { get; private set; }
    public T? Data { get; private set; }
    public string? ErrorMessage { get; private set; }

    public bool IsSuccess => Status == ServiceStatus.Ok;

    public static ServiceResult<T> Ok(T data) => new()
    {
        Status = ServiceStatus.Ok,
        Data = data
    };

    public static ServiceResult<T> BadRequest(string errorMessage) => new()
    {
        Status = ServiceStatus.BadRequest,
        ErrorMessage = errorMessage
    };

    public static ServiceResult<T> Unauthorized(string errorMessage) => new()
    {
        Status = ServiceStatus.Unauthorized,
        ErrorMessage = errorMessage
    };

    public static ServiceResult<T> NotFound(string? errorMessage = null) => new()
    {
        Status = ServiceStatus.NotFound,
        ErrorMessage = errorMessage
    };
}

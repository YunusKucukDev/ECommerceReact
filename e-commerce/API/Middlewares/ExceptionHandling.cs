using System.Text.Json;
using Microsoft.AspNetCore.Mvc;

namespace API.Middlewares;

public class ExceptionHandling
{
    private readonly RequestDelegate _delegate;
    private readonly ILogger<ExceptionHandling> _logger;
    private readonly IHostEnvironment _env;

    public ExceptionHandling(RequestDelegate @delegate, ILogger<ExceptionHandling> logger, IHostEnvironment env)
    {
        _delegate = @delegate;
        _logger = logger;
        _env = env;
    }

    public async Task InvokeAsync(HttpContext context)
    {
        try
        {
            await _delegate(context);
        }
        catch (Exception ex)
        {
            _logger.LogError(ex,ex.Message);
            context.Response.ContentType ="application/json";
            context.Response.StatusCode = 500;

            var response = new ProblemDetails
            {
                Status = 500,
                Detail = _env.IsDevelopment() ? ex.StackTrace?.ToString() : null ,
                Title = ex.Message
            };

            var options = new JsonSerializerOptions{PropertyNamingPolicy= JsonNamingPolicy.CamelCase};
            var json = JsonSerializer.Serialize(response,options);
            await context.Response.WriteAsync(json);
        }
    }


}
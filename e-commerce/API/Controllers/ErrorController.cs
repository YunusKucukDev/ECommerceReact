using Microsoft.AspNetCore.Mvc;

namespace API.Controllers;

[ApiController]
[Route("/api/[controller]")]
public class ErrorController : ControllerBase
{
    [HttpGet("not-found")]
    public IActionResult ErrorNotFound()
    {
        return NotFound(); // 404
    }

    [HttpGet("bad-request")]
    public IActionResult BadRequestError()
    {
        // Önemli: Burası 400 dönmeli
        return BadRequest(new ProblemDetails { Title = "Bu bir Bad Request hatasıdır." });
    }

    [HttpGet("unouthorize")] 
    public IActionResult UnouthorizeError()
    {
        // Önemli: Burası 401 dönmeli
        return Unauthorized(); 
    }

    [HttpGet("validation-error")]
    public IActionResult ValidationError()
    {
        // ModelState hataları Interceptor'da data.errors olarak yakalanacak
        ModelState.AddModelError("Hata1", "Birinci doğrulama hatası detayı.");
        ModelState.AddModelError("Hata2", "İkinci doğrulama hatası detayı.");

        return ValidationProblem(); // 400 - ValidationProblemDetails
    }

    [HttpGet("server-error")]
    public IActionResult ServerError()
    {
        throw new Exception("Sunucuda beklenmedik bir hata oluştu!");
    }
}

    

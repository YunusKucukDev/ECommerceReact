using API.Data;
using API.DTO;
using API.Entitiy;
using API.Service;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AccountController : ControllerBase
{
    private readonly UserManager<AppUser> _userManager;
    private readonly TokenService _tokenService;
    private readonly DataContex _contex;

    public AccountController(UserManager<AppUser> userManager, TokenService tokenService, DataContex contex)
    {
        _userManager = userManager;
        _tokenService = tokenService;
        _contex = contex;
    }

    [HttpPost("login")]
    public async Task<ActionResult<UserDTO>> Login(LoginDTO model)
    {
        var user = await _userManager.FindByNameAsync(model.UserName);

        if (user == null || !await _userManager.CheckPasswordAsync(user, model.Password))
        {
            return Unauthorized(new ProblemDetails { Title = "Kullanıcı adı veya şifre hatalı" });
        }

        // 1. Kullanıcının kendi sepetini (varsa) getir
        var userCart = await GetOrCreate(user.UserName);
        
        // 2. Cookie'deki anonim sepeti (varsa) getir
        var anonId = Request.Cookies["customerId"];
        if (!string.IsNullOrEmpty(anonId))
        {
            var anonCart = await GetOrCreate(anonId);

            if (anonCart != null)
            {
                // Anonim sepetteki ürünleri kullanıcı sepetine aktar
                foreach (var item in anonCart.CartItems)
                {
                    userCart.AddItem(item.Product, item.Quantity);
                }

                // Anonim sepeti sil ve cookie'yi temizle
                _contex.Carts.Remove(anonCart);
                Response.Cookies.Delete("customerId");
            }
        }

        await _contex.SaveChangesAsync();

        return Ok(new UserDTO 
        { 
            Token = await _tokenService.GenerateToken(user), 
            Name = user.Name 
        });
    }

    [HttpPost("register")]
    public async Task<IActionResult> CreateUser(RegisterDTO model)
    {
        if (!ModelState.IsValid) return BadRequest(ModelState);

        var user = new AppUser
        {
            Name = model.Name,
            UserName = model.UserName,
            Email = model.Email
        };

        var result = await _userManager.CreateAsync(user, model.Password);

        if (result.Succeeded)
        {
            await _userManager.AddToRoleAsync(user, "Customer");
            return StatusCode(200);
        }

        return BadRequest(result.Errors);
    }

    [Authorize]
    [HttpGet("getuser")]
    public async Task<ActionResult<UserDTO>> GetUser()
    {
        var user = await _userManager.FindByNameAsync(User.Identity?.Name!);
        if (user == null) return NotFound();

        return Ok(new UserDTO 
        { 
            Token = await _tokenService.GenerateToken(user), 
            Name = user.Name 
        });
    }

    // GÜNCELLENMİŞ GetOrCreate: Artık dışarıdan ID alabiliyor
    private async Task<Cart> GetOrCreate(string customerId = null)
    {
        // Eğer ID gönderilmemişse (genel çağrıysa) mevcut akıştan al
        if (string.IsNullOrEmpty(customerId))
        {
            customerId = GetCustomerId();
        }

        // Hala ID yoksa (ilk defa gelmiş anonim kullanıcı)
        if (string.IsNullOrEmpty(customerId))
        {
            customerId = Guid.NewGuid().ToString();
            var cookieOptions = new CookieOptions
            {
                Expires = DateTime.Now.AddMonths(1),
                IsEssential = true,
                HttpOnly = true
            };
            Response.Cookies.Append("customerId", customerId, cookieOptions);
        }

        var cart = await _contex.Carts
            .Include(i => i.CartItems)
            .ThenInclude(i => i.Product)
            .FirstOrDefaultAsync(i => i.CustomerId == customerId);

        if (cart == null)
        {
            cart = new Cart { CustomerId = customerId };
            _contex.Carts.Add(cart);
            // Not: Değişiklikler Login veya Cart metodunda SaveChanges ile kaydedilmeli
        }

        return cart;
    }

    private string GetCustomerId()
    {
        return User.Identity?.Name ?? Request.Cookies["customerId"];
    }
}
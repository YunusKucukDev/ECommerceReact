using API.Data;
using API.DTO;
using API.Entitiy;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CartController : ControllerBase
{
    private readonly DataContex _contex;

    public CartController(DataContex contex)
    {
        _contex = contex;
    }

    [HttpGet]
    public async Task<ActionResult<CartDto>> GetCart()
    {
        var cart = await GetOrCreate();
        return Ok(CartToDTO(cart));
    }

    [HttpPost]
    public async Task<IActionResult> AddItemToCart(int productId, int quantity)
    {
        var cart = await GetOrCreate();

        var product = await _contex.Products.FirstOrDefaultAsync(i => i.Id == productId);

        if (product == null)
            return NotFound("Ürün veritabanında bulunamadı.");

        cart.AddItem(product, quantity);

        var result = await _contex.SaveChangesAsync() > 0;

        if (result)
        {
            // GetCart metoduna yönlendirme yaparak güncel sepeti döner
            return CreatedAtAction(nameof(GetCart), CartToDTO(cart));
        }

        return BadRequest(new ProblemDetails { Title = "Ürün sepete eklenemedi." });
    }

    [HttpDelete]
    public async Task<IActionResult> DeleteItemFromCart(int productId, int quantity)
    {
        var cart = await GetOrCreate();

        cart.DeleteItem(productId, quantity);

        var result = await _contex.SaveChangesAsync() > 0;

        if (result)
        {
            return Ok();
        }
        
        return BadRequest(new ProblemDetails { Title = "Ürün sepetten çıkarılırken bir sorun oluştu." });
    }

    private async Task<Cart> GetOrCreate()
    {
        var customerId = GetCustomerId();
        if (string.IsNullOrEmpty(customerId))
        {
            customerId = Guid.NewGuid().ToString();
            var cookieOptions = new CookieOptions
            {
                Expires = DateTime.Now.AddMonths(1),
                IsEssential = true,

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
          
        }

        return cart;
    }

    private string GetCustomerId()
    {
        // Giriş yapmış kullanıcı adı yoksa Cookie'deki ID'yi döndür
        return User.Identity?.Name ?? Request.Cookies["customerId"];
    }

    private CartDto CartToDTO(Cart cart)
    {
        return new CartDto
        {
            CartId = cart.CartId,
            CustomerId = cart.CustomerId,
            CartItems = cart.CartItems.Select(item => new CartItemDto
            {
                ProductId = item.ProductId,
                ProductName = item.Product.Name,
                Price = item.Product.Price,
                Quantity = item.Quantity,
                ImageUrl = item.Product.ImageUrl
            }).ToList()
        };
    }
}
using Microsoft.AspNetCore.Identity;

namespace API.Entitiy;

public class AppUser : IdentityUser
{
    public string? Name { get; set; }
}
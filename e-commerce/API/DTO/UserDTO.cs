using System.ComponentModel.DataAnnotations;

namespace API.DTO;

public class UserDTO
{
    public string? Name { get; set; }
    public string? Token { get; set; }
}
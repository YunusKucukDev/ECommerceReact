using System.ComponentModel.DataAnnotations;

namespace API.Entitiy
{
    public class Products
    {
        [Key]
        public int Id { get; set; }
        [Required]
        public string? Name { get; set; }
        public decimal Price { get; set; }
        public string? Description { get; set; }
        public bool IsActive { get; set; }
        public string?  ImageUrl { get; set; }
        public int Stock { get; set; }
    }
}
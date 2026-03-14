using API.Entitiy;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace API.Data

{
    public class DataContex : IdentityDbContext<AppUser,AppRole,string>
    {
        public DataContex(DbContextOptions options) : base(options)
        {
        }

        public DbSet<Products> Products { get; set; }
        public DbSet<Cart> Carts { get; set; }
        public DbSet<Order> Orders { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            base.OnModelCreating(modelBuilder);
                modelBuilder.Entity<Products>().HasData(
                    new Products
                    {
                        Id = 1,
                        Name = "Saat 1",
                        Price = 988,
                        Description = "Description for Product 1",
                        IsActive = true,
                        ImageUrl = "../wwwroot/images/1.jpg"
                    },
                    new Products
                    {
                        Id = 2,
                        Name = "Saat 2",
                        Price = 2500,
                        Description = "Description for Product 2",
                        IsActive = true,
                        ImageUrl = "../wwwroot/images/2.jpg"
                    },
                    new Products
                    {
                        Id = 3,
                        Name = "saat 3",
                        Price = 6547,
                        Description = "Description for Product 3",
                        IsActive = true,
                        ImageUrl = "../wwwroot/images/3.jpg"
                    },
                    new Products
                    {
                        Id = 45,
                        Name = "saat 4",
                        Price = 963,
                        Description = "Description for Product 3",
                        IsActive = true,
                        ImageUrl = "../wwwroot/images/4.jpg"
                    },
                    new Products
                    {
                        Id = 4,
                        Name = "saat 5",
                        Price = 789,
                        Description = "Description for Product 3",
                        IsActive = true,
                        ImageUrl = "../wwwroot/images/5.jpg"
                    },
                    new Products
                    {
                        Id = 5,
                        Name = "saat 6",
                        Price = 982,
                        Description = "Description for Product 3",
                        IsActive = true,
                        ImageUrl = "../wwwroot/images/6.jpg"
                    },
                    new Products
                    {
                        Id = 6,
                        Name = "Product 3",
                        Price = 39.99m,
                        Description = "Description for Product 3",
                        IsActive = true,
                        ImageUrl = "../wwwroot/images/1.jpg"
                    },
                    new Products
                    {
                        Id = 7,
                        Name = "saat 7",
                        Price = 39.99m,
                        Description = "Description for Product 3",
                        IsActive = true,
                        ImageUrl = "../wwwroot/images/2.jpg"
                    },
                    new Products
                    {
                        Id = 8,
                        Name = "Product 3",
                        Price = 39.99m,
                        Description = "Description for Product 3",
                        IsActive = true,
                        ImageUrl = "../wwwroot/images/1.jpg"
                    }
                    
                );
        }
    }
}
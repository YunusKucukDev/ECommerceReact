using API.Entitiy;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.DependencyInjection;

namespace API.Data;

public static class SeedDatabase
{
    public static async void Initialize(IApplicationBuilder app)
    {
        var userManager = app.ApplicationServices
                .CreateAsyncScope()
                .ServiceProvider
                .GetRequiredService<UserManager<AppUser>>();

        
        var roleManager = app.ApplicationServices
                .CreateAsyncScope()
                .ServiceProvider
                .GetRequiredService<RoleManager<AppRole>>();


        if (!roleManager.Roles.Any())
        {
            var customer = new AppRole {Name = "Customer"};
            var admin = new AppRole {Name = "Admin"};

            await roleManager.CreateAsync(customer);
            await roleManager.CreateAsync(admin);
        }
        if (!userManager.Users.Any())
        {
            var customer = new AppUser {Name = "Belinay Küçük" , UserName = "belinaykck35" , Email="belinay@gmail.com"};
            var admin = new AppUser {Name = "Yunus Küçük" , UserName = "yunuskck35" , Email="yunus@gmail.com"};
           

            await userManager.CreateAsync(customer,"Aa1234.");
            await userManager.AddToRoleAsync(customer,"Customer");

            await userManager.CreateAsync(admin,"Aa12345.");
            await userManager.AddToRolesAsync(admin,["Admin","Customer"]);
        }


    }
}
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using API.Entitiy;

namespace API.DTO
{
    public class OrderDTO
    {

        public int Id { get; set; }
        public DateTime OrderDate { get; set; } = DateTime.Now;
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? Phone { get; set; }
        public string? City { get; set; }
        public string? AddressLine { get; set; }
        public string? CustomerId { get; set; }

        public OrderStatus OrderStatus { get; set; } = OrderStatus.pending;
        public List<OrderItemsDTO> OrderItems { get; set; } = new();

        public decimal Subtotal { get; set; }
        public decimal DeliveryFree { get; set; }
      
    }

    public class OrderItemsDTO
    {

    public int Id { get; set; }
    public int ProductId { get; set; }
    public string ProductName { get; set; }
    public string ProductImage { get; set; }
    public decimal Price { get; set; }
    public int Quantity { get; set; }
    }
}
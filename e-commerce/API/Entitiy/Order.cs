using System.ComponentModel.DataAnnotations;
using System.Linq.Expressions;

namespace API.Entitiy;

public class Order
{
    [Key]
    public int Id { get; set; }
    public DateTime OrderDate { get; set; } = DateTime.Now;
    public string? FirstName { get; set; }
    public string? LastName { get; set; }
    public string? Phone { get; set; }
    public string? City { get; set; }
    public string? AddressLine { get; set; }
    public string? CustomerId { get; set; }
    public OrderStatus OrderStatus { get; set; } = OrderStatus.pending;
    public List<OrderItems> OrderItems { get; set; } = new();
    public decimal Subtotal { get; set; }
    public decimal DeliveryFree { get; set; }
    public decimal GetTotal()
    {
        return Subtotal + DeliveryFree;
    }
    public string? ConversationId { get; set; }
    public string? BasketId { get; set; }
}


public class OrderItems
{
    [Key]
    public int Id { get; set; }
    public int OrderId { get; set; }
    public Products Product { get; set; }
    public Order Order { get; set; }
    public int ProductId { get; set; }
    public string ProductName { get; set; }
    public string ProductImage { get; set; }
    public decimal Price { get; set; }
    public int Quantity { get; set; }
}


public enum OrderStatus
{
    pending,
    Approved,
    PaymentFailded,
    Completed
}
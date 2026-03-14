namespace API.Entitiy;

public class Cart
{
    public int CartId { get; set; }
    public string CustomerId { get; set; } = null!;
    public List<CartItem> CartItems { get; set; } = new ();

    public void AddItem(Products products,int quantitiy)
    {
        var item = CartItems.Where(c=> c.ProductId == products.Id).FirstOrDefault();

        if (item == null)
        {
            CartItems.Add(new CartItem {Product = products , Quantity = quantitiy});
        }
        else
        {
            item.Quantity += quantitiy;
        }
    }

    public void DeleteItem(int ProductId , int quantitiy)
    {
        var item = CartItems.Where(c=> c.ProductId == ProductId).FirstOrDefault();

        if (item == null)
        {
            return ;
        }
        else
        {
            item.Quantity -= quantitiy;
        }

        if (item.Quantity==0)
        {   
            CartItems.Remove(item);
        }

    }

    public double CalculateTotal()
    {
        return (double)CartItems.Sum(i => i.Product.Price * i.Quantity);
    }



}

public class CartItem
{
    public int CartItemId { get; set; }
    public int ProductId { get; set; }
    public Products Product { get; set; } = null!;
    public int CartId { get; set; }
    public int Quantity { get; set; }
}
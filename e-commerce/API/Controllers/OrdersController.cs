using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using API.Data;
using API.DTO;
using API.Entitiy;
using Iyzipay;
using Iyzipay.Model;
using Iyzipay.Request;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrdersController : ControllerBase
    {
        private readonly DataContex _contex;
        private readonly IConfiguration _confing;

        public OrdersController(DataContex contex, IConfiguration confing)
        {
            _contex = contex;
            _confing = confing;
        }

        [HttpGet("GetOrders")]
        public async Task<ActionResult<List<OrderDTO>>> GetOrder()
        {
            return await _contex.Orders
                            .Include(i => i.OrderItems)
                            .Select(i => new OrderDTO
                            {
                                Id = i.Id,
                                CustomerId = i.CustomerId,
                                FirstName = i.FirstName,
                                LastName = i.LastName,
                                Phone = i.Phone,
                                AddressLine = i.AddressLine,
                                City = i.City,
                                DeliveryFree = i.DeliveryFree,
                                Subtotal = i.Subtotal,
                                OrderDate = i.OrderDate,
                                OrderStatus = i.OrderStatus,
                                OrderItems = i.OrderItems.Select(item => new OrderItemsDTO
                                {
                                    Id = item.Id,
                                    ProductName = item.ProductName,
                                    ProductId = item.ProductId,
                                    ProductImage = item.ProductImage,
                                    Price = item.Price,
                                    Quantity = item.Quantity
                                }).ToList()

                            })
                            .Where(i => i.CustomerId == User.Identity!.Name)
                            .ToListAsync();
        }


        [HttpGet("{id}", Name = "GetOrder")]
        public async Task<ActionResult<OrderDTO?>> GetOrder(int id)
        {
            return await _contex.Orders
                            .Include(i => i.OrderItems)
                            .Select(i => new OrderDTO
                            {
                                Id = i.Id,
                                CustomerId = i.CustomerId,
                                FirstName = i.FirstName,
                                LastName = i.LastName,
                                Phone = i.Phone,
                                AddressLine = i.AddressLine,
                                City = i.City,
                                DeliveryFree = i.DeliveryFree,
                                Subtotal = i.Subtotal,
                                OrderDate = i.OrderDate,
                                OrderStatus = i.OrderStatus,
                                OrderItems = i.OrderItems.Select(item => new OrderItemsDTO
                                {
                                    Id = item.Id,
                                    ProductName = item.ProductName,
                                    ProductId = item.ProductId,
                                    ProductImage = item.ProductImage,
                                    Price = item.Price,
                                    Quantity = item.Quantity
                                }).ToList()

                            })
                            .Where(i => i.CustomerId == User.Identity!.Name && i.Id == id)
                            .FirstOrDefaultAsync();
        }

        [Authorize]
        [HttpPost("CreateOrder")]
        public async Task<ActionResult<Order>> CreateOrder(CreateOrderDTO createOrderDTO)
        {
            var cart = await _contex.Carts
                        .Include(i => i.CartItems)
                        .ThenInclude(i => i.Product)
                        .Where(i => i.CustomerId == User.Identity!.Name)
                        .FirstOrDefaultAsync();

            if (cart == null) return BadRequest(new ProblemDetails { Title = "Problem getting Cart" });

            var items = new List<OrderItems>();

            foreach (var item in cart.CartItems)
            {
                var product = await _contex.Products.FindAsync(item.ProductId);
                var orderItem = new OrderItems
                {
                    ProductId = product.Id,
                    ProductName = product.Name,
                    ProductImage = product.ImageUrl,
                    Price = product.Price,
                    Quantity = item.Quantity

                };

                items.Add(orderItem);
                product.Stock -= item.Quantity;

            }

            var subtotal = items.Sum(i => i.Price * i.Quantity);
            var deliferyFee = 0;

            var order = new Order
            {
                OrderItems = items,
                CustomerId = User.Identity!.Name,
                FirstName = createOrderDTO.FirstName,
                LastName = createOrderDTO.LastName,
                Phone = createOrderDTO.Phone,
                City = createOrderDTO.City,
                AddressLine = createOrderDTO.AddressLine,
                Subtotal = subtotal,
                DeliveryFree = deliferyFee
            };

            // payment
            var paymentResult = await ProccessPayment(createOrderDTO, cart);

            order.ConversationId = paymentResult.ConversationId;
            order.BasketId = paymentResult.BasketId;


            if (paymentResult.Status =="failure")
            {
                return BadRequest(new ProblemDetails{Title = paymentResult.ErrorMessage});
            }



            _contex.Orders.Add(order);
            _contex.Carts.Remove(cart);

            var result = await _contex.SaveChangesAsync() > 0;

            if (result)
            {
                return CreatedAtAction(nameof(GetOrder), new { id = order.Id }, order.Id);
            }

            return BadRequest(new ProblemDetails { Title = "Sipariş oluşturulamadı" });

        }

        private async Task<Payment> ProccessPayment(CreateOrderDTO model, Cart cart)
        {
            Options options = new Options();
            options.ApiKey = _confing["PaymentApi:ApiKey"];
            options.SecretKey = _confing["PaymentApi:SecretKey"];
            options.BaseUrl = "https://sandbox-api.iyzipay.com";

            CreatePaymentRequest request = new CreatePaymentRequest();
            request.Locale = Locale.TR.ToString();
            request.ConversationId = Guid.NewGuid().ToString();
            request.Price = cart.CalculateTotal().ToString();
            request.PaidPrice = cart.CalculateTotal().ToString();
            request.Currency = Currency.TRY.ToString();
            request.Installment = 1;
            request.BasketId = cart.CartId.ToString();
            request.PaymentChannel = PaymentChannel.WEB.ToString();
            request.PaymentGroup = PaymentGroup.PRODUCT.ToString();

            PaymentCard paymentCard = new PaymentCard();
            paymentCard.CardHolderName = model.CardName;
            paymentCard.CardNumber = model.CardNumber;
            paymentCard.ExpireMonth = model.CardExperiMonth;
            paymentCard.ExpireYear = model.CardExpireYear;
            paymentCard.Cvc = model.CardCvc;
            paymentCard.RegisterCard = 0;
            request.PaymentCard = paymentCard;

            Buyer buyer = new Buyer();
            buyer.Id = "BY789";
            buyer.Name = model.FirstName;
            buyer.Surname = model.LastName;
            buyer.GsmNumber = model.Phone;
            buyer.Email = "email@email.com";
            buyer.IdentityNumber = "74300864791";
            buyer.LastLoginDate = "2015-10-05 12:43:35";
            buyer.RegistrationDate = "2013-04-21 15:12:09";
            buyer.RegistrationAddress = model.AddressLine;
            buyer.Ip = "85.34.78.112";
            buyer.City = model.City;
            buyer.Country = "Turkey";
            buyer.ZipCode = "34732";
            request.Buyer = buyer;

            Address shippingAddress = new Address();
            shippingAddress.ContactName = model.FirstName + " " + model.LastName;
            shippingAddress.City = model.City;
            shippingAddress.Country = "Türkiye";
            shippingAddress.Description = model.AddressLine;
            shippingAddress.ZipCode = "34742";

            request.ShippingAddress = shippingAddress;
            request.BillingAddress = shippingAddress;

            List<BasketItem> basketItems = new List<BasketItem>();

            foreach (var item in cart.CartItems)
            {
                BasketItem BasketItem = new BasketItem();
                BasketItem.Id = item.Product.Id.ToString();
                BasketItem.Name = item.Product.Name;
                BasketItem.Category1 = "Collectibles";
                BasketItem.Category2 = null;
                BasketItem.ItemType = BasketItemType.PHYSICAL.ToString();
                BasketItem.Price = ((double)item.Product.Price * item.Quantity).ToString();
                basketItems.Add(BasketItem);
            }

            request.BasketItems = basketItems;

            return await Payment.Create(request, options);
        }

    }
}
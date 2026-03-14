export interface CartItem
{
    imageUrl : string;
    productName : string;
    price : number;
    productId : number;
    quantity : number
}

export interface Cart
{
    cartId : number;
    customerId : string;
    cartItems : CartItem[];
}
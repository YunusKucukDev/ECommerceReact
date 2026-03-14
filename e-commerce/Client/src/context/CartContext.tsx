import { createContext, PropsWithChildren, useContext, useState } from "react";
import { Cart } from "../Model/ICart";

interface CartContextValue {
    cart: Cart | null;
    setCart: (cart: Cart) => void;
    deleteItem: (productId: number, quantity: number) => void;
}

export const CartContext = createContext<CartContextValue | undefined>(undefined);

export function useCartContext() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCartContext must be used within a CartContextProvider");
    }
    return context;
}

export function CartContextProvider({ children }: PropsWithChildren<any>) {
    const [cart, setCart] = useState<Cart | null>(null);

    function deleteItem(productId: number, quantity: number) {
        if (!cart) return;

        const items = [...cart.cartItems];
        const itemIndex = items.findIndex(i => i.productId === productId);

        if (itemIndex >= 0) {
            items[itemIndex].quantity -= quantity;
            // Eğer miktar 0 veya altına düşerse ürünü listeden tamamen çıkar
            if (items[itemIndex].quantity <= 0) {
                items.splice(itemIndex, 1);
            }
            setCart({ ...cart, cartItems: items });
        }
    }

    return (
        <CartContext.Provider value={{ cart, setCart, deleteItem }}>
            {children}
        </CartContext.Provider>
    );
}
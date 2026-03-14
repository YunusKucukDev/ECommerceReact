import { __DO_NOT_USE__ActionTypes, createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { Cart } from "../../Model/ICart";
import request from "../../api/Request";

interface CartState {
    cart: Cart | null;
    status: string
}

// CartSlice.ts

const initialState: CartState = {
    // null yerine boş bir yapı ile başlatmak güvenlidir
    cart: { cartItems: [] } as any,
    status: "idle"
}

export const AddItemToCart = createAsyncThunk<Cart, { productId: number, quantity?: number }>(
    "cart/AddItemToCart",
    async ({ productId, quantity = 1 }, thunkAPI) => {
        try {
            return await request.Cart.additem(productId, quantity);
        } catch (error: any) {
            // Hata durumunda boş dönmek yerine hatayı fırlatıyoruz
            return thunkAPI.rejectWithValue({ error: error.data });
        }
    }
);

export const DeleteItemToCart = createAsyncThunk<Cart, { productId: number, quantity?: number }>(
    "cart/DeleteItemToCart",
    async ({ productId, quantity = 1 }, thunkAPI) => {
        try {
            return await request.Cart.deleteItem(productId, quantity);
        } catch (error: any) {
            return thunkAPI.rejectWithValue({ error: error.data });
        }
    }
);

export const getCart = createAsyncThunk<Cart>(
    "cart/getCart",
    async (_, thunkAPI) => {
        try {
            return await request.Cart.get();
        } catch (error: any) {
            return thunkAPI.rejectWithValue({ error: error.data })
        }
    }
)



export const CartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        setCart: (state, action) => {
            state.cart = action.payload
        },
        clearCart : (state) =>{
            state.cart = null
        }
    },
    extraReducers: (builder) => {
        builder.addCase(AddItemToCart.pending, (state, action) => {
            console.log(action);
            state.status = "pending"
        })

        builder.addCase(AddItemToCart.fulfilled, (state, action) => {
            state.cart = action.payload;
            state.status = "idle";
        })

        builder.addCase(AddItemToCart.rejected, (state) => {
            state.status = "idle";
        })
        builder.addCase(DeleteItemToCart.pending, (state, action) => {
            console.log(action);
            state.status = "pending"
        })

        builder.addCase(DeleteItemToCart.fulfilled, (state, action) => {
            state.cart = action.payload;
            state.status = "idle";
        })

        builder.addCase(DeleteItemToCart.rejected, (state) => {
            state.status = "idle";
        })

        builder.addCase(getCart.fulfilled, (state, action) => {
            state.cart = action.payload;
            state.status = "idle";
        })

        builder.addCase(getCart.rejected, (_, action) => {
            console.log(action.payload);
        })
    }
})


export const { setCart ,clearCart } = CartSlice.actions;
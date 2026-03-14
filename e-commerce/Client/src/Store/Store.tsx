import { configureStore } from "@reduxjs/toolkit"
import { counterSlice } from "../Features/Counter/CounterSlice"
import { CartSlice } from "../Features/Cart/CartSlice"
import { catalogSlice } from "../Features/Catalog/CatalogSlice"
import { AccountSlice } from "../Features/Account/AccountSlice"
import { useDispatch, useSelector } from "react-redux"

export const store = configureStore({
    reducer: {
        counter: counterSlice.reducer,
        cart  : CartSlice.reducer,
        catalog : catalogSlice.reducer,
        account : AccountSlice.reducer
    }

})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispacth = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>()
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { User } from "../../Model/IUser";
import { FieldValues } from "react-hook-form";
import request from "../../api/Request";
import { routers } from "../../Router/Routes";

interface AccountState {
    user: User | null;

}

const initialState: AccountState = {
    user: null
}

export const loginUser = createAsyncThunk<User, FieldValues>(
    "account/login",
    async (data, { rejectedWithValue }) => {
        try {
            const user = await request.Account.login(data)
            localStorage.setItem("user", JSON.stringify(user))
            return user;
        } catch (error: any) {
            return rejectedWithValue({ error: error.data })
        }
    }
)

export const getUser = createAsyncThunk<User>(
    "account/getuser",
    async (_, thunkAPI) => {
        thunkAPI.dispatch(setUser(JSON.parse(localStorage.getItem("user")!)));
        try {
            const user = await request.Account.getUser();
            localStorage.setItem("user", JSON.stringify(user))
            return user;
        } catch (error: any) {
            return thunkAPI.rejectWithValue({ error: error.data })
        }
    }
)

export const AccountSlice = createSlice({
    name: "account",
    initialState,
    reducers: {
        logout: (state) => {
            state.user = null;
            localStorage.removeItem("user");
            routers.navigate("/catalog")
        },
        setUser: (state, action) => {
            state.user = action.payload
        }
    },
    extraReducers: (builder => {
        builder.addCase(loginUser.fulfilled, (state, action) => {
            state.user = action.payload;
        })

        builder.addCase(getUser.fulfilled, (state, action) => {
            state.user = action.payload;
        })

        builder.addCase(getUser.rejected, (state) => {
            state.user = null;
            localStorage.removeItem("user");
            routers.navigate("/catalog")
        })
    })
})

export const { logout, setUser } = AccountSlice.actions;
import { createSlice, PayloadAction } from "@reduxjs/toolkit"


export interface CounterState {
    value : number
}

const initialState : CounterState ={
    value:0,
}

export const counterSlice = createSlice({
    name : "counter",
    initialState,
    reducers : {
        increment : (state)=>{
            state.value +=1;
        },
        decrement : (state)=>{
            if (state.value >= 1) {
                state.value -=1;
            }
            else
                state.value = 0
        },
        incrementByAmount : (state,action : PayloadAction<number>)=>{
            state.value +=action.payload;
        }
    }
})

export const {increment ,decrement, incrementByAmount} = counterSlice.actions;


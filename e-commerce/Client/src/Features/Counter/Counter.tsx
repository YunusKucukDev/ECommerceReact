import { Button, ButtonGroup, Typography } from "@mui/material";
import { useDispatch } from "react-redux";
import { decrement, increment, incrementByAmount } from "./CounterSlice";
import { useAppSelector } from "../../Store/Store";


export default function Counter(){

    const count = useAppSelector((state) => state.counter.value);
    const dispacth = useDispatch()

    return(
        <>
        <Typography>{count}</Typography>
        <ButtonGroup>
            <Button onClick={()=>dispacth(increment())}>increment</Button>
            <Button onClick={()=>dispacth(decrement())}>decremenet</Button>
            <Button onClick={()=>dispacth(incrementByAmount(5))}>incrementByAmount</Button>
        </ButtonGroup>
        </>
    )
}



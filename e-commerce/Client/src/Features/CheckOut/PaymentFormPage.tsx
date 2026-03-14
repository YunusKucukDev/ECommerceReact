import { Grid, TextField } from "@mui/material";
import { useFormContext } from "react-hook-form";

export default function PaymentForm()
{
    const { register, formState: {errors} } = useFormContext();
    return (
        <Grid container spacing={3}>

            <Grid size={{xs: 12, md: 6}}>
                 <TextField 
                    {...register("CardName", {required: "Card name is required"})}
                    label="Enter card name" 
                    fullWidth autoFocus 
                    sx={{mb: 2}} 
                    size="small"
                    error={!!errors.CardName}></TextField>
            </Grid>

            <Grid size={{xs: 12 , md: 6}}>
                 <TextField 
                    {...register("CardNumber", {required: "Card number is required"})}
                    label="Enter card number" 
                    fullWidth 
                    sx={{mb: 2}} 
                    size="small"
                    error={!!errors.CardNumber}></TextField>
            </Grid>

            <Grid size={{xs: 6 , md: 6}}>
                 <TextField 
                    {...register("CardExperiMonth", {required: "Expiry date is required"})}
                    label="Enter expiry date Mounth" 
                    fullWidth 
                    sx={{mb: 2}} 
                    size="small"
                    error={!!errors.CardExperiMonth}></TextField>
            </Grid>
            <Grid size={{xs: 6 , md: 6}}>
                 <TextField 
                    {...register("CardExpireYear", {required: "Expiry date is required"})}
                    label="Enter expiry date Year" 
                    fullWidth 
                    sx={{mb: 2}} 
                    size="small"
                    error={!!errors.CardExpireYear}></TextField>
            </Grid>

            <Grid size={{xs: 12 , md: 6}}>
                 <TextField 
                    {...register("CardCvc", {required: "Cvv is required"})}
                    label="Enter cvv" 
                    fullWidth 
                    sx={{mb: 2}} 
                    size="small"
                    error={!!errors.CardCvc}></TextField>
            </Grid>

        </Grid>
    );
}
import { Grid, TextField } from "@mui/material";
import { useFormContext } from "react-hook-form";

function AddressFormPage() {
  // errors içinden ilgili alanların hatalarını alacağız
  const { register, formState: { errors } } = useFormContext();

  return (
    <Grid container spacing={2} >
      {/* İsim */}
      <Grid item xs={12} sm={6}>
        <TextField
          {...register("firstName", { required: "İsim gereklidir" })}
          label="İsminizi Giriniz"
          fullWidth
          variant="outlined"
          error={!!errors.firstName}
          helperText={errors.firstName?.message as string}
        />
      </Grid>

      {/* Soyisim */}
      <Grid item xs={12} sm={6}>
        <TextField
          {...register("lastName", { required: "Soyisim gereklidir" })}
          label="Soyadınızı Giriniz"
          fullWidth
          variant="outlined"
          error={!!errors.lastName}
          helperText={errors.lastName?.message as string}
        />
      </Grid>

      {/* Telefon */}
      <Grid item xs={12}>
        <TextField
          {...register("phone", { required: "Telefon gereklidir" })}
          label="Telefon Numaranızı Giriniz"
          fullWidth
          variant="outlined"
          error={!!errors.phone}
          helperText={errors.phone?.message as string}
        />
      </Grid>

      {/* Şehir */}
      <Grid item xs={12}>
        <TextField
          {...register("city", { required: "Şehir gereklidir" })}
          label="Şehir Giriniz"
          fullWidth
          variant="outlined"
          error={!!errors.city}
          helperText={errors.city?.message as string}
        />
      </Grid>

      {/* Adres */}
      <Grid item xs={12}>
        <TextField
          {...register("AddressLine", { required: "Adres gereklidir" })}
          label="Adres Giriniz"
          fullWidth
          multiline
          rows={3}
          variant="outlined"
          error={!!errors.AddressLine}
          helperText={errors.AddressLine?.message as string}
        />
      </Grid>
    </Grid>
  );
}

export default AddressFormPage;
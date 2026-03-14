import { Grid } from "@mui/material";
import { IProduct } from "../../Model/IProduct";
import Product from "./Product";

function ProductList(props: any) {

  return (
    <Grid container spacing={2} >
      {props.products.map((p: IProduct) => (
        <Grid size={{ xs: 6, md: 4, lg: 3 }} key={p.id}>
          <Product key={p.id} product={p}></Product>
        </Grid>
      ))}
    </Grid>
  )
}

export default ProductList

import { 
    Button, Card, CardActions, CardContent, CardMedia, 
    IconButton, Typography, Box 
} from "@mui/material";
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import { Link } from "react-router-dom";
import { AddItemToCart } from "../Cart/CartSlice";
import { useAppDispacth } from "../../Store/Store";

function Product(props: any) {

  const dispatch = useAppDispacth();
  return (
    <>
      <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
        <CardMedia
          sx={{ height: 160, backgroundSize: "contain", bgcolor: '#f5f5f5' }}
          image={props.product.imageUrl
            ? `http://localhost:5262/images/${props.product.imageUrl.split('/').pop()}`
            : "https://via.placeholder.com/160"}
        />
        <CardContent sx={{ flexGrow: 1 }}>
          <Typography gutterBottom variant="h6" component="h2" noWrap sx={{ fontWeight: 600 }}>
            {props.product.name}
          </Typography>
          <Typography variant="body1" color="primary" sx={{ fontWeight: 'bold' }}>
            {props.product.price.toFixed(2)} TL
          </Typography>
        </CardContent>

        <CardActions sx={{ display: 'flex', justifyContent: 'space-between', p: 1.5 }}>
          <IconButton 
            onClick={() => dispatch(AddItemToCart({productId : props.product.id}))} 
            color="primary"
          >
            <AddShoppingCartIcon sx={{ fontSize: "28px" }} />
          </IconButton>

          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <IconButton color="error" size="small">
              <DeleteIcon />
            </IconButton>

            <Button 
                variant="outlined" 
                size="small" 
                component={Link} 
                to={`/catalog/${props.product.id}`}
                startIcon={<SearchIcon />}
                sx={{ textTransform: 'none', borderRadius: 2 }}
            >
              Detay
            </Button>
          </Box>
        </CardActions>
      </Card>
    </>
  );
}

export default Product;
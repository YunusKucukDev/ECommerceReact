import { Avatar, List, ListItem, ListItemAvatar, ListItemText, Typography } from "@mui/material"
import { useAppSelector } from "../../Store/Store"


function InfoPage() {

    const { cart } = useAppSelector(state => state.cart);
    const subTotal = cart?.cartItems?.reduce((acc, item) => acc + (item.price * item.quantity), 0) ?? 0;

    return (
        <>
            <Typography variant="subtitle2" sx={{ color: "text.secondary" }}>Toplam</Typography>
            <Typography variant="h5" gutterBottom sx={{ color: "text.secondary" }}>{subTotal}TL</Typography>
            <List>
                {cart?.cartItems.map((item) => (
                    <ListItem key={item.productId} sx={{ py: 1, px: 0 }}>
                        <ListItemAvatar>
                            <Avatar varinat="square" src={item.imageUrl
                                ? `http://localhost:5262/images/${item.imageUrl.split('/').pop()}`
                                : "https://via.placeholder.com/160"}></Avatar>
                        </ListItemAvatar>
                        <ListItemText sx={{ mr: 2 }} primary={item.productName} secondary={`x${item.quantity} Adet`}></ListItemText>
                        <Typography variant="body1">
                            {item.price}TL
                        </Typography>
                    </ListItem>
                ))

                }
            </List >
        </>
    )
}

export default InfoPage
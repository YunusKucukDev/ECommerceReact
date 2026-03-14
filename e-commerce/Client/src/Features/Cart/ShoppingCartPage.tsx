import {
    Paper, Table, TableBody, TableCell, TableContainer,
    TableHead, TableRow, Typography, IconButton, Box,
    Button, Divider, Container
} from "@mui/material"
import { Link, Link as RouterLink } from 'react-router-dom'
import { AddItemToCart, DeleteItemToCart } from "./CartSlice"
import { useAppDispacth, useAppSelector } from "../../Store/Store"
import { AddCircleOutline, DeleteOutline, RemoveCircleOutline } from "@mui/icons-material";

function ShoppingCartPage() {
    const { cart, status } = useAppSelector((state) => state.cart);
    const dispacth = useAppDispacth();


    if (!cart && status.includes('pending')) {
        return <Typography align="center" sx={{ mt: 5 }}>Sepet yükleniyor...</Typography>;
    }

    // Güvenli hesaplama
    const subTotal = cart?.cartItems?.reduce((acc, item) => acc + (item.price * item.quantity), 0) ?? 0;
    const totalItemsCount = cart?.cartItems?.reduce((acc, item) => acc + item.quantity, 0) ?? 0;

    // Gerçekten boşsa göster
    if (!cart || !cart.cartItems || cart.cartItems.length === 0) {
        return (
            <Container sx={{ textAlign: 'center', mt: 10 }}>
                <Typography variant="h4">Sepetiniz şu an boş.</Typography>
                <Button variant="contained" component={RouterLink} to="/catalog" sx={{ mt: 3 }}>
                    Alışverişe Başla
                </Button>
            </Container>
        );
    }

    return (
        <Container maxWidth={false} sx={{ mt: 4, mb: 4, px: { xs: 2, md: 9 } }}>
            <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold' }}>
                Sepetim ({totalItemsCount} Ürün bulunmakta)
            </Typography>

            <Box sx={{
                display: 'flex',
                flexDirection: { xs: 'column', lg: 'row' },
                gap: 4,
                alignItems: 'flex-start'
            }}>
                {/* SOL TARAF: Ürün Listesi */}
                <Box sx={{ flex: { xs: '1 1 100%', lg: '0 0 75%' }, width: '100%' }}>
                    <TableContainer component={Paper} elevation={2} sx={{ borderRadius: 3 }}>
                        <Table sx={{ minWidth: 600 }}>
                            <TableHead sx={{ bgcolor: '#fafafa' }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Ürün</TableCell>
                                    <TableCell align="center" sx={{ fontWeight: 'bold' }}>Adet</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Toplam</TableCell>
                                    <TableCell align="right"></TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {cart.cartItems.map((item) => (
                                    <TableRow key={item.productId} hover>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center', p: 1 }}>
                                                <img
                                                    src={`http://localhost:5262/images/${item.imageUrl.split('/').pop()}`}
                                                    alt={item.productName}
                                                    style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8, marginRight: 16 }}
                                                />
                                                <Box>
                                                    <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>{item.productName}</Typography>
                                                    <Typography variant="body2" color="primary">
                                                        {item.price.toLocaleString('tr-TR')} TL
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box sx={{ display: 'inline-flex', alignItems: 'center', border: '1px solid #ddd', borderRadius: 2 }}>
                                                <IconButton onClick={() => dispacth(DeleteItemToCart({ productId: item.productId }))} size="small">
                                                    <RemoveCircleOutline fontSize="small" />
                                                </IconButton>
                                                <Typography sx={{ mx: 1.5, fontWeight: 'bold' }}>{item.quantity}</Typography>
                                                <IconButton onClick={() => dispacth(AddItemToCart({ productId: item.productId }))} size="small">
                                                    <AddCircleOutline fontSize="small" />
                                                </IconButton>
                                            </Box>
                                        </TableCell>
                                        <TableCell align="right">
                                            <Typography sx={{ fontWeight: 700 }}>
                                                {(item.quantity * item.price).toLocaleString('tr-TR')} TL
                                            </Typography>
                                        </TableCell>
                                        <TableCell align="right">
                                            <IconButton onClick={() => dispacth(DeleteItemToCart({ productId: item.productId, quantity: item.quantity }))} color="error">
                                                <DeleteOutline/>
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>

                {/* SAĞ TARAF: Özet Paneli */}
                <Box sx={{ flex: { xs: '1 1 100%', lg: '0 0 25%' }, width: '100%', position: { lg: 'sticky' }, top: 100 }}>
                    <Paper elevation={4} sx={{ p: 3, borderRadius: 3 }}>
                        <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>Sipariş Özeti</Typography>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography color="text.secondary">Ara Toplam</Typography>
                            <Typography>{subTotal.toLocaleString('tr-TR')} TL</Typography>
                        </Box>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography color="text.secondary">Kargo</Typography>
                            <Typography color="success.main">Bedava</Typography>
                        </Box>
                        <Divider sx={{ my: 2 }} />
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                            <Typography variant="h6" fontWeight="bold">Toplam</Typography>
                            <Typography variant="h6" color="primary" fontWeight="bold">
                                {subTotal.toLocaleString('tr-TR')} TL
                            </Typography>
                        </Box>
                        <Button component={Link} to="/checkoutpage" variant="contained" fullWidth size="large" sx={{ borderRadius: 2, textTransform: 'none' }}>
                            Ödemeye Geç
                        </Button>
                    </Paper>
                </Box>
            </Box>
        </Container>
    );
}

export default ShoppingCartPage;
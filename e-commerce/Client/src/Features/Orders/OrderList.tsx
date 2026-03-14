import {
    Button,
    CircularProgress,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Typography,
    Box,
    TableFooter
} from "@mui/material";
import { useEffect, useState } from "react";
import { Order } from "../../Model/IOrder";
import request from "../../api/Request";
import { ArrowRightRounded } from "@mui/icons-material";
import { IoMdClose } from "react-icons/io";

const orderStatus = [
    "Pending",
    "Approved",
    "Payment Failed",
    "Completed"
];



export default function OrderList() {
    const [orders, setorders] = useState<Order[] | null>(null);
    const [loading, setloading] = useState(false);
    const [selectedorder, setSelectedOrder] = useState<Order | null>(null);
    const [open, setOpen] = useState(false);

    const subTotal = selectedorder?.orderItems?.reduce((acc, item) => acc + (item.price * item.quantity), 0) ?? 0;

    // DÜZELTME: open state'ini değil, gelen order nesnesini set etmelisin
    function handleDialogOpen(order: Order) {
        setSelectedOrder(order);
        setOpen(true);
    }

    function handleDialogClose() {
        setOpen(false);
        setSelectedOrder(null);
    }

    useEffect(() => {
        setloading(true);
        request.Order.getOrders()
            .then(orders => setorders(orders))
            .catch(err => console.log(err))
            .finally(() => setloading(false));
    }, []);

    // DÜZELTME: Loading durumunda return eklenmeli, aksi halde kod aşağı akmaya devam eder
    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <>
            <TableContainer component={Paper} sx={{ boxShadow: 3, borderRadius: 2 }}>
                <Table sx={{ minWidth: 650 }}>
                    <TableHead sx={{ bgcolor: '#f5f5f5' }}>
                        <TableRow>
                            <TableCell sx={{ fontWeight: 'bold' }}>Order Id</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Order Status</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Order Date</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>Total</TableCell>
                            <TableCell></TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {orders?.map((order) => (
                            <TableRow key={order.id} hover>
                                <TableCell>#{order.id}</TableCell>
                                <TableCell>{orderStatus[order.orderStatus] || "Unknown"}</TableCell>
                                <TableCell>{new Date(order.orderDate).toLocaleDateString('tr-TR')}</TableCell>
                                <TableCell>{order.subtotal} TL</TableCell>
                                <TableCell align="right">
                                    <Button
                                        onClick={() => handleDialogOpen(order)}
                                        size="small"
                                        variant="outlined"
                                        endIcon={<ArrowRightRounded />}
                                    >
                                        Details
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog
                onClose={handleDialogClose}
                open={open}
                fullWidth
                maxWidth="md" // Genellikle sipariş detayı için sm veya md yeterlidir
            >
                <DialogTitle sx={{ m: 0, p: 2, fontWeight: 'bold' }}>
                    Sipariş Detayı: #{selectedorder?.id}
                </DialogTitle>
                <IconButton
                    onClick={handleDialogClose}
                    sx={{ position: "absolute", right: 8, top: 8, color: (theme) => theme.palette.grey[500] }}
                >
                    <IoMdClose />
                </IconButton>
                <DialogContent dividers>
                    <Box sx={{ p: 1 }}>
                        <Typography variant="h6" gutterBottom color="primary">Teslimat Bilgileri</Typography>
                        <Typography variant="body1"><strong>İsim:</strong> {selectedorder?.firstName} {selectedorder?.lastName}</Typography>
                        <Typography variant="body1"><strong>Şehir:</strong> {selectedorder?.city}</Typography>
                        <Typography variant="body1"><strong>Adres:</strong> {selectedorder?.addressLine}</Typography>

                        {/* Eğer ürünler listesi varsa buraya ekleyebilirsin */}
                    </Box>

    

                    <TableContainer component={Paper} sx={{ mt: 3, boxShadow: 2, borderRadius: 2 }}>
                        <Table sx={{ minWidth: 600 }}>
                            <TableHead sx={{ bgcolor: '#fafafa' }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Ürün Resmi</TableCell>
                                    <TableCell sx={{ fontWeight: 'bold' }}>Ürün Adı</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Fiyat</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Adet</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold' }}>Toplam</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {selectedorder?.orderItems?.map((item) => (
                                    <TableRow key={item.id} hover>
                                        <TableCell>
                                            <Box
                                                component="img"
                                                src={`http://localhost:5262/images/${item.productImage.split('/').pop()}`}
                                                alt={item.productName}
                                                sx={{ width: 60, height: 60, objectFit: 'cover', borderRadius: 1 }}
                                            />
                                        </TableCell>
                                        <TableCell>{item.productName}</TableCell>
                                        <TableCell align="right">{item.price.toFixed(2)} TL</TableCell>
                                        <TableCell align="right">{item.quantity}</TableCell>
                                        <TableCell align="right">{(item.quantity * item.price).toFixed(2)} TL</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                            <TableFooter sx={{ bgcolor: '#f5f5f5' }}>
                                <TableRow>
                                    <TableCell colSpan={4} align="right" sx={{ fontWeight: 'bold', fontSize: '1.1rem' }}>
                                        Genel Toplam:
                                    </TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 'bold', fontSize: '1.1rem', color: 'primary.main' }}>
                                        {subTotal.toFixed(2)} TL
                                    </TableCell>
                                </TableRow>
                            </TableFooter>
                        </Table>
                    </TableContainer>



                </DialogContent>
                <DialogActions>
                    <Button onClick={handleDialogClose} color="primary">Kapat</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}
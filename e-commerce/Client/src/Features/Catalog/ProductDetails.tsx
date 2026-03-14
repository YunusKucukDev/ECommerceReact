import {
  Box, Button, Divider, Grid, Paper,
  Table, TableBody, TableCell, TableContainer, TableRow,
  Typography, Stack,

} from '@mui/material';
import { ArrowBackIos } from '@mui/icons-material';
import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router';
import { AddItemToCart } from '../Cart/CartSlice';
import { fetchProductsById, selectProductById } from './CatalogSlice';
import { useAppDispacth, useAppSelector } from '../../Store/Store';




function ProductDetails() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispacth = useAppDispacth();
  const product = useAppSelector(state => selectProductById(state , Number(id)))

  useEffect(() => {
    if (id)
      dispacth(fetchProductsById(parseInt(id)))
  }, [id]);

  if (!product) return <Typography variant="h4">Ürün bulunamadı.</Typography>;

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, maxWidth: '1200px', margin: 'auto' }}>
      <Button
        startIcon={<ArrowBackIos />}
        onClick={() => navigate(-1)}
        sx={{ mb: 3, textTransform: 'none' }}
      >
        Kataloğa Dön
      </Button>

      <Grid container spacing={6}>
        <Grid item xs={12} md={6}>
          <Paper elevation={0} sx={{ borderRadius: 4, overflow: 'hidden', border: '1px solid #eee' }}>
            <img
              src={`http://localhost:5262/images/${product.imageUrl.split('/').pop()}`}
              alt={product.name}
              style={{ width: "100%", display: 'block', objectFit: 'cover' }}
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Typography variant='h3' fontWeight="bold" gutterBottom>
            {product.name}
          </Typography>

          <Typography variant='h4' color='secondary' sx={{ mb: 2, fontWeight: 500 }}>
            {(product.price / 100).toLocaleString('tr-TR', { style: 'currency', currency: 'TRY' })}
          </Typography>

          <Divider sx={{ mb: 4 }} />

          <TableContainer component={Box} sx={{ mb: 4 }}>
            <Table size="small">
              <TableBody>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold', border: 'none', pl: 0 }}>Açıklama</TableCell>
                  <TableCell sx={{ border: 'none' }}>{product.description}</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell sx={{ fontWeight: 'bold', border: 'none', pl: 0 }}>Stok Durumu</TableCell>
                  <TableCell sx={{ border: 'none', color: product.stock > 0 ? 'green' : 'red' }}>
                    {product.stock > 0 ? `${product.stock} adet var` : 'Stokta Yok'}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>

          <Stack direction="row" spacing={2} alignItems="center">
            <Button
              // ÖNEMLİ: Arrow function kullanımı
              onClick={() => dispacth(AddItemToCart({productId : product.id}))}
              variant="contained"
              size="large"
              fullWidth
              sx={{
                height: '56px',
                borderRadius: '8px',
                fontSize: '1.1rem',
                textTransform: 'none',
                boxShadow: 3
              }}
            >
            Sepete Ekle
            </Button>
          </Stack>
        </Grid>
      </Grid>
    </Box>
  );
}

export default ProductDetails;
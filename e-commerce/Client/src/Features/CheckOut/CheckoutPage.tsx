import { useState } from 'react'
import { ChevronLeftRounded, ChevronRightRounded } from '@mui/icons-material'
import {
    Box,
    Button,
    Grid,
    Paper,
    Step,
    StepLabel,
    Stepper,
    Typography,
    Container
} from '@mui/material'
import { useForm, FormProvider, FieldValues } from 'react-hook-form'

// Proje içi importlar
import AddressFormPage from './AddressFormPage'
import PaymentFormPage from './PaymentFormPage'
import InfoPage from './InfoPage'
import ReviewPage from './ReviewPage'
import request from '../../api/Request'
import { clearCart } from '../Cart/CartSlice'
import { useAppDispacth } from '../../Store/Store'

const steps = ["Teslimat", "Ödeme", "Özet"];

function getStepContent(step: number) {
    switch (step) {
        case 0: return <AddressFormPage />
        case 1: return <PaymentFormPage />
        case 2: return <ReviewPage />
        default: throw new Error("Bilinmeyen step")
    }
}

function CheckoutPage() {
    const [activestep, setActivestep] = useState(0)
    const [orderId, setOrderId] = useState(0)
    const [loading, setloading] = useState(false)
    const dispacth = useAppDispacth();

    const methods = useForm({
        mode: 'onTouched'
    });

    async function handleNext(data: FieldValues) {
        // Eğer son adımda isek API'ye gönder
        if (activestep === steps.length - 1) {
            setloading(true);
            try {
                const responseId = await request.Order.createOrder(data);
                setOrderId(responseId);
                setActivestep(activestep + 1); // Başarı ekranına geç (step 3)
                dispacth(clearCart());
            } catch (error) {
                console.log("Sipariş hatası:", error);
            } finally {
                setloading(false);
            }
        } else {
            setActivestep((prev) => prev + 1);
        }
    }

    const handleBack = () => setActivestep((prev) => prev - 1);

    const onSubmit = (data: FieldValues) => {
        handleNext(data);
    };

    return (
        <Container maxWidth="lg" sx={{ my: 4 }}>
            <Typography
                component="h1" variant="h4" align="center"
                sx={{ mb: 4, fontWeight: 'bold', color: '#333' }}
            >
                Ödeme İşlemleri
            </Typography>

            <Box sx={{ mb: 5 }}>
                <Stepper activeStep={activestep} alternativeLabel>
                    {steps.map((label) => (
                        <Step key={label}>
                            <StepLabel
                                sx={{
                                    '& .MuiStepLabel-label': {
                                        textAlign: 'center',
                                        width: '100%',
                                        fontWeight: 500
                                    }
                                }}
                            >
                                {label}
                            </StepLabel>
                        </Step>
                    ))}
                </Stepper>
            </Box>

            <Paper elevation={3} sx={{ borderRadius: 3, overflow: 'hidden', minHeight: 600 }}>
                <Grid container>
                    {/* SOL KOLON - Sipariş Özeti (Başarı ekranında gizlenir) */}
                    {activestep < steps.length && (
                        <Grid item xs={12} md={4} sx={{ bgcolor: '#f8f9fa', borderRight: '1px solid #dee2e6' }}>
                            <Box sx={{ p: 4 }}>
                                <Typography variant="h6" sx={{ mb: 3, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1 }}>
                                    Sipariş Özeti
                                </Typography>
                                <InfoPage />
                            </Box>
                        </Grid>
                    )}

                    {/* SAĞ KOLON - Form veya Başarı Mesajı */}
                    <Grid item xs={12} md={activestep === steps.length ? 12 : 8}>
                        <Box sx={{
                            p: { xs: 3, md: 5 },
                            height: '100%',
                            justifyContent: "center",
                            display: "flex"
                        }}>
                            <Box sx={{ width: '100%', maxWidth: 600 }}>
                                {activestep === steps.length ? (
                                    // BAŞARI EKRANI
                                    <Box sx={{ textAlign: 'center', py: 10 }}>
                                        <Typography variant="h4" gutterBottom color="success.main" sx={{ fontWeight: 'bold' }}>
                                            Siparişiniz Alındı! 🎉
                                        </Typography>
                                        <Typography variant="h6" sx={{ mb: 3, color: 'text.secondary' }}>
                                            Sipariş numaranız: <strong>#{orderId}</strong>
                                        </Typography>
                                        <Button
                                            variant="contained"
                                            size="large"
                                            sx={{ mt: 3, px: 5, borderRadius: 2 }}
                                            href="/catalog"
                                        >
                                            Kataloğa Dön
                                        </Button>
                                    </Box>
                                ) : (
                                    // FORM EKRANI
                                    <FormProvider {...methods}>
                                        <form onSubmit={methods.handleSubmit(onSubmit)}>
                                            <Typography variant="h4" sx={{ mb: 4, fontWeight: 700, color: '#1976d2' }}>
                                                {steps[activestep]}
                                            </Typography>

                                            <Box sx={{ minHeight: '350px' }}>
                                                {getStepContent(activestep)}
                                            </Box>

                                            <Box sx={{
                                                display: 'flex',
                                                justifyContent: 'space-between',
                                                pt: 3,
                                                mt: 5,
                                                borderTop: '1px solid #eee'
                                            }}>
                                                <Button
                                                    type="button"
                                                    onClick={handleBack}
                                                    disabled={activestep === 0}
                                                    startIcon={<ChevronLeftRounded />}
                                                    sx={{ fontWeight: 'bold' }}
                                                >
                                                    GERİ DÖN
                                                </Button>

                                                <Button
                                                    disabled={loading}
                                                    type="submit"
                                                    variant="contained"
                                                    endIcon={activestep !== steps.length - 1 && <ChevronRightRounded />}
                                                    sx={{ px: 4, py: 1.2, fontWeight: 'bold', borderRadius: 2 }}
                                                >
                                                    {loading ? 'İşleniyor...' : (activestep === steps.length - 1 ? 'SİPARİŞİ ONAYLA' : 'DEVAM ET')}
                                                </Button>
                                            </Box>
                                        </form>
                                    </FormProvider>
                                )}
                            </Box>
                        </Box>
                    </Grid>
                </Grid>
            </Paper>
        </Container>
    )
}

export default CheckoutPage
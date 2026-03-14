import { LockOutlined } from "@mui/icons-material";
import { Avatar, Box, Button, Container, Paper, TextField, Typography, Link } from "@mui/material";
import { FieldValues, useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { Link as RouterLink } from "react-router-dom";
import { toast } from "react-toastify";
import request from "../../api/Request";

export default function RegisterPage() {
    const navigate = useNavigate();

    const { register, handleSubmit, setError, formState: { errors, isSubmitting, isValid } } = useForm({
        defaultValues: {
            username: "",
            name: "",
            email: "",
            password: ""
        },
        mode: "onTouched"
    });

    async function submitForm(data: FieldValues) {
        request.Account.register(data)
            .then(() => {
                toast.success("Kayıt başarılı, giriş yapabilirsiniz.");
                navigate("/login");
            }).catch(result => {
                const { data: serverErrors } = result;
                // Backend'den gelen hataları kontrol et
                if (Array.isArray(serverErrors)) {
                    serverErrors.forEach((error: any) => {
                        if (error.code === "DuplicateUserName") {
                            setError("username", { message: "Bu kullanıcı adı zaten alınmış." });
                        }
                        else if (error.code === "DuplicateEmail") {
                            setError("email", { message: "Bu e-posta adresi zaten kayıtlı." });
                        }
                    });
                }
            });
    }

    return (
        <Container maxWidth="sm"> {/* Genişlik xs'den sm'e çıkarıldı */}
            <Paper 
                elevation={6} 
                sx={{ 
                    marginTop: 12, 
                    padding: { xs: 4, md: 6 }, // Mobilde 4, masaüstünde 6 birim padding
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    borderRadius: 3 
                }}
            >
                <Avatar sx={{ m: 1, bgcolor: "secondary.main", width: 56, height: 56 }}>
                    <LockOutlined fontSize="large" />
                </Avatar>
                
                <Typography component="h1" variant="h4" sx={{ mb: 3, fontWeight: 'bold' }}>
                    Kayıt Ol
                </Typography>

                <Box component="form" onSubmit={handleSubmit(submitForm)} noValidate sx={{ mt: 2, width: '100%' }}>
                    <TextField 
                        {...register("username", { required: "Kullanıcı adı zorunludur" })}
                        label="Kullanıcı Adı" 
                        fullWidth 
                        autoFocus 
                        sx={{ mb: 3 }} 
                        variant="outlined"
                        error={!!errors.username}
                        helperText={errors.username?.message}
                    />

                    <TextField 
                        {...register("name", { required: "İsim zorunludur" })}
                        label="Ad Soyad" 
                        fullWidth 
                        sx={{ mb: 3 }} 
                        variant="outlined"
                        error={!!errors.name}
                        helperText={errors.name?.message}
                    />

                    <TextField 
                        {...register("email", {
                            required: "E-posta zorunludur",
                            pattern: {
                                value: /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/,
                                message: "Geçerli bir e-posta adresi giriniz"
                            }
                        })}
                        label="E-posta Adresi" 
                        fullWidth 
                        sx={{ mb: 3 }} 
                        variant="outlined"
                        error={!!errors.email}
                        helperText={errors.email?.message}
                    />

                    <TextField 
                        {...register("password", { 
                            required: "Şifre zorunludur", 
                            minLength: {
                                value: 6,
                                message: "Şifre en az 6 karakter olmalıdır"
                            }
                        })}
                        label="Şifre" 
                        type="password" 
                        fullWidth 
                        sx={{ mb: 4 }} 
                        variant="outlined"
                        error={!!errors.password}
                        helperText={errors.password?.message}
                    />

                    <Button 
                        disabled={!isValid || isSubmitting}
                        type="submit" 
                        variant="contained" 
                        fullWidth 
                        size="large"
                        sx={{ 
                            py: 1.5, 
                            fontSize: '1.1rem',
                            textTransform: 'none',
                            fontWeight: 'bold'
                        }}
                    >
                        {isSubmitting ? "Kaydediliyor..." : "Kayıt Ol"}
                    </Button>

                    <Box sx={{ mt: 3, textAlign: 'center' }}>
                        <Link component={RouterLink} to="/login" variant="body2" sx={{ textDecoration: 'none' }}>
                            Zaten bir hesabın var mı? Giriş Yap
                        </Link>
                    </Box>
                </Box>
            </Paper>
        </Container>
    );
}
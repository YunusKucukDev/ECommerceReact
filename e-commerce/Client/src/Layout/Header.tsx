import * as React from 'react';
import { AppBar, Box, Toolbar, IconButton, Typography, Menu, Container, Avatar, Button, Tooltip, MenuItem, Badge, Stack } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import AdbIcon from '@mui/icons-material/Adb';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { Link as RouterLink } from 'react-router-dom';
import { logout } from '../Features/Account/AccountSlice';
import { useAppDispacth, useAppSelector} from '../Store/Store';
import { clearCart } from '../Features/Cart/CartSlice';

const pages = [
  { title: "Anasayfa", to: "/" },
  { title: "Katalog", to: "/catalog" },
  { title: "Ürünler", to: "/products" },
  { title: "İletişim", to: "/contact" },
  { title: "Siparişler", to: "/orders" },
];

const links = [
  { title: "Login", to: "/login" },
  { title: "Register", to: "/register" }
];

const settings = ['Profil', 'Hesap', 'Admin Panel'];

function ResponsiveAppBar() {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const { cart } = useAppSelector(state => state.cart);
  const { user } = useAppSelector(state => state.account);
  const dispatch = useAppDispacth();

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleOpenUserMenu = (event) => setAnchorElUser(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);
  const handleCloseUserMenu = () => setAnchorElUser(null);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(clearCart());
    handleCloseUserMenu();
  };

  const totalItemsCount = cart?.cartItems?.reduce((acc, item) => acc + item.quantity, 0) ?? 0;

  return (
    <AppBar position="sticky" sx={{ mb: 4, backgroundColor: '#1976d2' }}>
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          {/* LOGO - Desktop */}
          <AdbIcon sx={{ display: { xs: 'none', md: 'flex' }, mr: 1 }} />
          <Typography
            variant="h6"
            noWrap
            component={RouterLink}
            to="/"
            sx={{
              mr: 2,
              display: { xs: 'none', md: 'flex' },
              fontFamily: 'monospace',
              fontWeight: 700,
              letterSpacing: '.2rem',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            E-SHOP
          </Typography>

          {/* MOBILE MENU (Hamburger) */}
          <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
            <IconButton size="large" onClick={handleOpenNavMenu} color="inherit">
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: 'block', md: 'none' } }}
            >
              {pages.map((page) => (
                <MenuItem key={page.title} onClick={handleCloseNavMenu} component={RouterLink} to={page.to}>
                  <Typography textAlign="center">{page.title}</Typography>
                </MenuItem>
              ))}
              <hr />
              {!user && links.map((link) => (
                <MenuItem key={link.title} onClick={handleCloseNavMenu} component={RouterLink} to={link.to}>
                  <Typography textAlign="center">{link.title}</Typography>
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* LOGO - Mobile */}
          <Typography
            variant="h5"
            noWrap
            component={RouterLink}
            to="/"
            sx={{
              mr: 2,
              display: { xs: 'flex', md: 'none' },
              flexGrow: 1,
              fontFamily: 'monospace',
              fontWeight: 700,
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            E-SHOP
          </Typography>

          {/* DESKTOP NAV MENU */}
          <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' } }}>
            {pages.map((page) => (
              <Button
                key={page.title}
                component={RouterLink}
                to={page.to}
                sx={{ my: 2, color: 'white', display: 'block', textTransform: 'none' }}
              >
                {page.title}
              </Button>
            ))}
          </Box>

          {/* SAĞ TARAF */}
          <Box sx={{ flexGrow: 0, display: 'flex', alignItems: 'center' }}>
            
            {/* Login/Register (Sadece Desktop) */}
            {!user && (
              <Stack direction="row" spacing={1} sx={{ display: { xs: 'none', md: 'flex' }, mr: 2 }}>
                {links.map((link) => (
                  <Button
                    key={link.title}
                    component={RouterLink}
                    to={link.to}
                    sx={{ color: 'white', textTransform: 'none', border: '1px solid rgba(255,255,255,0.5)' }}
                  >
                    {link.title}
                  </Button>
                ))}
              </Stack>
            )}

            {/* Sepet */}
            <IconButton component={RouterLink} to="/cart" color="inherit" sx={{ mr: 2 }}>
              <Badge badgeContent={totalItemsCount} color="error">
                <ShoppingCartIcon />
              </Badge>
            </IconButton>

            {/* Kullanıcı Alanı */}
            {user ? (
              <>
                <Tooltip title="Ayarlar">
                  <IconButton onClick={handleOpenUserMenu} sx={{ p: 0, border: '2px solid white' }}>
                    <Avatar alt={user.name} src="/static/images/avatar/2.jpg" sx={{ width: 35, height: 35 }} />
                  </IconButton>
                </Tooltip>
                <Menu
                  sx={{ mt: '45px' }}
                  anchorEl={anchorElUser}
                  open={Boolean(anchorElUser)}
                  onClose={handleCloseUserMenu}
                >
                  <MenuItem disabled>
                    <Typography variant="body2" sx={{ fontWeight: 'bold' }}>{user.username}</Typography>
                  </MenuItem>
                  {settings.map((setting) => (
                    <MenuItem key={setting} onClick={handleCloseUserMenu}>
                      <Typography textAlign="center">{setting}</Typography>
                    </MenuItem>
                  ))}
                  <MenuItem onClick={handleLogout}>
                    <Typography textAlign="center" color="error">Çıkış Yap</Typography>
                  </MenuItem>
                </Menu>
              </>
            ) : (
                /* Mobilde profil ikonu yerine sadece giriş yap uyarısı gösterilebilir */
                <Box sx={{ display: { xs: 'flex', md: 'none' } }}>
                   <IconButton component={RouterLink} to="/login" color="inherit">
                      <Avatar sx={{ width: 30, height: 30 }} />
                   </IconButton>
                </Box>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default ResponsiveAppBar;
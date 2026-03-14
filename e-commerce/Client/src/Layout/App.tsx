import { useEffect } from "react";
import { Container, CssBaseline } from "@mui/material";
import { Outlet } from "react-router";
import { ToastContainer } from 'react-toastify';
import "react-toastify/dist/ReactToastify.css";
import { useAppDispacth } from "../Store/Store";
import { getCart } from "../Features/Cart/CartSlice";
import { getUser } from "../Features/Account/AccountSlice";
import Header from "./Header";



function App() {

  const dispacth = useAppDispacth();

  const initApp = async () => {
    await dispacth(getUser())
    await dispacth(getCart())
  }


  useEffect(() => {
    initApp();
  }, []);

  return (
    <>
      <ToastContainer position="bottom-right" hideProgressBar theme="colored" />
      <CssBaseline /><CssBaseline />
      <Header />
      <Container maxWidth={false} sx={{ px: { xs: 2, md: 5 }, maxWidth: '89%' }}>
        <Outlet />
      </Container>
    </>
  )
}

export default App





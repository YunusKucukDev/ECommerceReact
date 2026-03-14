import { createBrowserRouter, Navigate } from "react-router";
import App from "../Layout/App";
import AboutPage from "../Features/AboutPage";
import ContactPage from "../Features/ContactPage";
import HomePage from "../Features/HomePage";
import CatalogPage from "../Features/Catalog/CatalogPage";
import ProductDetails from "../Features/Catalog/ProductDetails";
import ErrorPage from "../Features/ErrorPage";
import ServerError from "../Errors/ServerError";
import NotFound from "../Errors/NotFound";
import ShoppingCartPage from "../Features/Cart/ShoppingCartPage";
import LoginPage from "../Features/Account/LoginPage";
import RegisterPage from "../Features/Account/RegisterPage";
import CheckoutPage from "../Features/CheckOut/CheckoutPage";
import AuthGuard from "./AuthGuard";
import OrderList from "../Features/Orders/OrderList";

export const routers = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                element: <AuthGuard />, children: [
                    { path: "checkoutpage", element: <CheckoutPage /> },
                    { path: "orders", element: <OrderList /> },
                ]
            },

            { path: "", element: <HomePage /> },
            { path: "login", element: <LoginPage /> },
            { path: "register", element: <RegisterPage /> },
            { path: "about", element: <AboutPage /> },
            { path: "contact", element: <ContactPage /> },
            { path: "error", element: <ErrorPage /> },
            { path: "cart", element: <ShoppingCartPage /> },
            { path: "server-error", element: <ServerError /> },
            { path: "not-found", element: <NotFound /> },
            { path: "catalog", element: <CatalogPage /> },
            { path: "catalog/:id", element: <ProductDetails /> },
            { path: "*", element: <Navigate to="/not-found" /> },
        ]
    }
])
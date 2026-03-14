import axs, { AxiosError, AxiosResponse } from 'axios'
import { toast } from 'react-toastify';
import { routers } from '../Router/Routes';
import { store } from '../Store/Store';


axs.defaults.baseURL = "http://localhost:5262/api/"
axs.defaults.withCredentials = true;

axs.interceptors.request.use(request => {
    const token = store.getState().account.user?.token;
    if (token) {
        request.headers.Authorization = `Bearer ${token}`
    }
    return request;
})

axs.interceptors.response.use(response => {
    return response;
}, (error: AxiosError) => {
    const { data, status } = error.response as AxiosResponse;
    switch (status) {
        case 400:
            if (data.errors) {
                const modelErrors: string[] = [];

                for (const key in data.errors) {
                    modelErrors.push(data.errors[key]);
                }

                throw modelErrors
            }
            toast.error(data.title);
            break

        case 401:
            toast.error(data.title);
            break
        case 404:
            routers.navigate("/not-found", { state: { error: data, status: status } })
            break
        case 500:
            routers.navigate("/server-error", { state: { error: data, status: status } })
            break
        default:
            break
    }
    return Promise.reject(error.response);
})



const queries = {

    get: (url: string) => axs.get(url).then((response: AxiosResponse) => response.data),
    post: (url: string, body: {}) => axs.post(url, body).then((response: AxiosResponse) => response.data),
    put: (url: string, body: {}) => axs.put(url, body).then((response: AxiosResponse) => response.data),
    delete: (url: string) => axs.delete(url).then((response: AxiosResponse) => response.data),

}

const Errors = {
    get400Error: () => queries.get("/error/bad-request"),
    get401Error: () => queries.get("/error/unouthorize"),
    get404Error: () => queries.get("/error/not-found"),
    getValidationError: () => queries.get("/error/validation-Error"),
    get500Error: () => queries.get("/error/server-error")
}

const Catalog = {
    list: () => queries.get("products"),
    details: (id: number) => queries.get(`products/${id}`)
}

const Cart = {
    get: () => queries.get("cart"),
    additem: (productId: number, quantity = 1) =>
        queries.post(`cart?productId=${productId}&quantity=${quantity}`, {}),

    // Silme işleminde de miktar dinamik olmalı
    deleteItem: (productId: number, quantity = 1) =>
        queries.delete(`cart?productId=${productId}&quantity=${quantity}`),
}

const Account = {
    login: (formData: any) => queries.post("account/login", formData),
    register: (formData: any) => queries.post("account/register", formData),
    getUser: () => queries.get("account/getuser")
}

const Order = {
    getOrders: () => queries.get("orders/getorders"),
    getOrder: (id: number) => queries.get(`orders/getorder/${id}`),
    createOrder: (formData: any) => queries.post("orders/createorder", formData)

}

const request = {
    Catalog, Errors, Cart, Account, Order
}

export default request


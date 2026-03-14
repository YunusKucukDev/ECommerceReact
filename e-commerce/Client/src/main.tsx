
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from 'react-router'
import { routers } from './Router/Routes.tsx'
import { CartContextProvider } from './context/CartContext.tsx'
import { store } from './Store/Store.tsx'
import { Provider } from "react-redux"

createRoot(document.getElementById('root')!).render(
  <>
    <Provider store={store}>
      <CartContextProvider>
        <RouterProvider router={routers} />
      </CartContextProvider>
    </Provider>
  </>
)

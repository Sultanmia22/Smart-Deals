import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import RootLayouts from './Layouts/RootLayouts';
import Home from './Components/Home/Home';
import AllProducts from './Components/AllProducts/AllProducts';
import AuthProvider from './AuthContent/AuthProvider';
import Register from './Components/Register/Register';
import MyProducts from './Components/MyProducts/MyProducts';
import MyBids from './Components/MyBids/MyBids';
import PrivetRoutes from './Layouts/PrivetRoutes';
import ProductDetails from './Components/ProductDetails/ProductDetails';
import CreatProduct from './Components/CreatProduct/CreatProduct';

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayouts />,
    children: [

      {
        index: true,
        element: <Home />
      },

      {
        path: '/allproducts',
        element: <AllProducts />
      },

      {
        path: '/register',
        element: <Register />
      },

      {
        path: '/myproducts',
        element: <PrivetRoutes>
          <MyProducts />
        </PrivetRoutes>,
      },

      {
        path: '/mybids',
        element: <PrivetRoutes>
          <MyBids />
        </PrivetRoutes>
      },

      {
        path: '/productDetails/:id',
        loader: ({ params }) => fetch(`https://smart-deals-api-server-psi.vercel.app/products/${params.id}`),
        element: <PrivetRoutes>
          <ProductDetails />
        </PrivetRoutes>
      },

      {
        path: '/creatProduct',
        element: <PrivetRoutes>
          <CreatProduct />
        </PrivetRoutes>
      }
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </StrictMode>,
)

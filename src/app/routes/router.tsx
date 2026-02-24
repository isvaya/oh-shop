import { createBrowserRouter, Navigate } from 'react-router-dom';
import { AppLayout } from '../layout/AppLayout';
import { CatalogPage } from '../../pages/CatalogPage/CatalogPage';
import { CartPage } from '../../pages/CartPage/CartPage';
import { NotFoundPage } from '../../pages/NotFoundPage/NotFoundPage';
import { OrdersPage } from '../../pages/OrdersPage/OrdersPage';
import { ProductPage } from '../../pages/ProductPage/ProductPage';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Navigate to="/catalog" replace /> },
      { path: 'catalog', element: <CatalogPage /> },
      { path: 'cart', element: <CartPage /> },
      { path: 'orders', element: <OrdersPage /> },
      { path: 'product', element: <ProductPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]);

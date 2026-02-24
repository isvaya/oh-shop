import './Header.css';
import { Menu } from 'antd';
import type { FC } from 'react';
import { Link, useLocation } from 'react-router-dom';

export const HeaderComponent: FC = () => {
  const location = useLocation();

  const items = [
    { key: 'catalog', label: <Link to="/catalog">Catalog</Link> },
    { key: '/cart', label: <Link to="/cart">Cart</Link> },
    { key: '/orders', label: <Link to="/orders">Orders</Link> },
  ];
  return (
    <>
      <header>
        <img src="/ohshop-logo1.png" alt="logo" className="logo-img" />
        <Menu
          mode="horizontal"
          theme="dark"
          selectedKeys={[location.pathname]}
          items={items}
        />
      </header>
    </>
  );
};

import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import { HeaderComponent } from '../components/Header/Header';

export const AppLayout = () => {
  return (
    <Layout>
      <HeaderComponent />
      <Outlet />
    </Layout>
  );
};

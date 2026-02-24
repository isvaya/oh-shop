import { Layout } from 'antd';
import { Outlet } from 'react-router-dom';
import { HeaderComponent } from '../../components/Header/Header';
import { FooterComponent } from '../../components/Footer/Footer';

export const AppLayout = () => {
  return (
    <Layout>
      <div className="app-layout">
        <HeaderComponent />
        <main className="app-main">
          <Outlet />
        </main>
        <FooterComponent />
      </div>
    </Layout>
  );
};

import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import BackgroundEffects from './BackgroundEffects';
import NotificationDrawer from './NotificationDrawer';

const Layout = () => {
  const mainMargin = '5rem';

  return (
    <div className="relative min-h-screen">
      <BackgroundEffects />
      <Sidebar />
      <NotificationDrawer />
      <main
        className="min-h-screen transition-all duration-300 px-4 sm:px-6 md:px-8"
        style={{ marginLeft: mainMargin }}
      >
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
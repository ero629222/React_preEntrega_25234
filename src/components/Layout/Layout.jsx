import React from 'react';
import Header from './Header';
import Footer from './Footer';

function Layout({ children, isAuthenticated, onLogout }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header isAuthenticated={isAuthenticated} onLogout={onLogout} />
      <main style={{ flexGrow: 1, padding: '20px' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
}

export default Layout;
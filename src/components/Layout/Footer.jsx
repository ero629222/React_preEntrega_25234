import React from 'react';

function Footer() {
  return (
    <footer style={{ backgroundColor: '#f0f0f0', padding: '10px', textAlign: 'center' }}>
      <p>&copy; {new Date().getFullYear()} Mi Proyecto eCommerce. Derechos Reservados.</p>
    </footer>
  );
}

export default Footer;
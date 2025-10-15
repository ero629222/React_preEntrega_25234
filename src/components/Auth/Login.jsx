import React from 'react';
import { useNavigate } from 'react-router-dom';

function Login({ onLogin }) {
  const navigate = useNavigate();

  const handleLogin = () => {
    // Simular inicio de sesión exitoso
    onLogin(true);
    // Redirigir al usuario a una ruta protegida (por ejemplo, el panel)
    navigate('/dashboard'); 
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', textAlign: 'center' }}>
      <h1>Iniciar Sesión</h1>
      <p>Pulsa el botón para simular el inicio de sesión y acceder a las rutas protegidas.</p>
      <button onClick={handleLogin} style={{ padding: '10px 20px', backgroundColor: 'blue', color: 'white', border: 'none', cursor: 'pointer' }}>
        Simular Login
      </button>
    </div>
  );
}

export default Login;

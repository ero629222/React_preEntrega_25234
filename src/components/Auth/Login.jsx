import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiLock } from 'react-icons/fi';
import { toast } from 'react-toastify';
import { useAuth } from '../../context/AuthContext';

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [formValues, setFormValues] = useState({ email: '', password: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formValues.email || !formValues.password) {
      toast.error('Completá email y contraseña.');
      return;
    }
    setIsSubmitting(true);
    try {
      login({ email: formValues.email, password: formValues.password });
      toast.success('Sesión iniciada.');
      const redirectTo = location.state?.from?.pathname ?? '/';
      navigate(redirectTo, { replace: true });
    } catch (error) {
      console.error(error);
      toast.error(error?.message ?? 'No se pudo iniciar sesión.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="row justify-content-center">
      <Helmet>
        <title>Iniciar Sesión | LFC Store</title>
        <meta name="description" content="Iniciá sesión para administrar tu carrito y catálogo." />
      </Helmet>
      <div className="col-12 col-md-6">
        <div className="glass-panel p-4">
          <div className="d-flex align-items-center gap-2 mb-3">
            <FiLock aria-hidden="true" size={24} />
            <h1 className="h4 m-0">Ingreso a la plataforma</h1>
          </div>
          <p className="text-secondary">
            Este login es simulado y guarda tu sesión en el navegador para bloquear el carrito a usuarios no autenticados.
          </p>
          <form onSubmit={handleSubmit} className="d-flex flex-column gap-3" aria-label="Formulario de inicio de sesión">
            <div>
              <label htmlFor="email" className="form-label required">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                className="form-control"
                placeholder="correo@ejemplo.com"
                value={formValues.email}
                onChange={handleChange}
                required
              />
            </div>
            <div>
              <label htmlFor="password" className="form-label required">Contraseña</label>
              <input
                id="password"
                name="password"
                type="password"
                className="form-control"
                placeholder="••••••••"
                value={formValues.password}
                onChange={handleChange}
                required
                minLength={4}
              />
            </div>
            <button type="submit" className="btn btn-gradient py-2" disabled={isSubmitting}>
              {isSubmitting ? 'Ingresando...' : 'Ingresar' }
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Login;

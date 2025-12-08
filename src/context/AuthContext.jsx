import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

const AuthContext = createContext(null);
const AUTH_STORAGE_KEY = 'lfc_auth_user';
const ADMIN_EMAIL = 'admin@hotmail.com';
const ADMIN_PASSWORD = 'admin';

const normalizeEmail = (email) => (email ? email.trim().toLowerCase() : '');

const buildUserPayload = ({ email, name, role }) => ({
  email,
  name: name ?? email.split('@')[0],
  role,
  loggedAt: new Date().toISOString(),
});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticating, setIsAuthenticating] = useState(true);

  useEffect(() => {
    if (typeof window === 'undefined') {
      setIsAuthenticating(false);
      return;
    }
    const storedUser = window.localStorage.getItem(AUTH_STORAGE_KEY);
    if (storedUser) {
      try {
        const parsed = JSON.parse(storedUser);
        const email = normalizeEmail(parsed?.email);
        const role = parsed?.role ?? (email === ADMIN_EMAIL ? 'admin' : 'user');
        setUser({ ...parsed, email, role });
      } catch (error) {
        console.error('Error parsing stored auth user', error);
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    }
    setIsAuthenticating(false);
  }, []);

  const login = (credentials) => {
    const email = normalizeEmail(credentials?.email);
    if (!email) {
      throw new Error('Ingresá un email válido.');
    }

    const password = credentials?.password ?? '';
    const isAdminAttempt = email === ADMIN_EMAIL;

    if (isAdminAttempt && password !== ADMIN_PASSWORD) {
      throw new Error('Credenciales de administrador incorrectas.');
    }

    const role = isAdminAttempt ? 'admin' : 'user';
    const authPayload = buildUserPayload({
      email,
      name: credentials?.name,
      role,
    });
    setUser(authPayload);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authPayload));
    }
    return authPayload;
  };

  const logout = () => {
    setUser(null);
    if (typeof window !== 'undefined') {
      window.localStorage.removeItem(AUTH_STORAGE_KEY);
    }
  };

  const value = useMemo(() => ({
    user,
    isAuthenticated: Boolean(user),
    isAuthenticating,
    login,
    logout,
  }), [user, isAuthenticating]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider');
  }
  return context;
};

import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiChevronDown, FiLogIn, FiLogOut, FiShoppingCart, FiUser } from 'react-icons/fi';
import styled, { css } from 'styled-components';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useCatalog } from '../../context/CatalogContext';

const StyledHeader = styled.header`
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.4);
`;

const Brand = styled(Link)`
  font-weight: 700;
  font-size: 1.5rem;
  color: var(--brand-dark);
`;

const NavButton = styled.button`
  border: none;
  background: transparent;
  color: var(--brand-dark);
  font-weight: 600;
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
`;

const linkBaseStyles = css`
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  font-weight: 600;
  text-decoration: none;
  color: var(--brand-dark);
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover,
  &:focus-visible {
    background-color: rgba(36, 52, 90, 0.12);
    color: var(--brand-dark);
  }

  &.active {
    background-color: var(--brand-dark);
    color: #fff;
  }
`;

const NavItem = styled(NavLink)`
  ${linkBaseStyles};
`;

const CartLink = styled(NavLink)`
  ${linkBaseStyles};
`;

const DropdownWrapper = styled.div`
  position: relative;
`;

const DropdownToggle = styled.button`
  ${linkBaseStyles};
  border: none;
  background: transparent;
  cursor: pointer;
`;

const DropdownMenu = styled.div`
  position: absolute;
  top: calc(100% + 0.4rem);
  right: 0;
  min-width: 14rem;
  background: rgba(255, 255, 255, 0.98);
  border-radius: 0.9rem;
  box-shadow: 0 18px 45px rgba(19, 25, 40, 0.18);
  padding: 0.65rem;
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  opacity: ${(props) => (props.$open ? 1 : 0)};
  visibility: ${(props) => (props.$open ? 'visible' : 'hidden')};
  transform: translateY(${(props) => (props.$open ? '0' : '-0.5rem')});
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;
  z-index: 1000;
`;

const DropdownItem = styled(Link)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.45rem 0.75rem;
  border-radius: 0.6rem;
  color: var(--brand-dark);
  font-weight: 500;
  font-size: 0.95rem;
  text-decoration: none;
  letter-spacing: 0.01em;

  &:hover,
  &:focus-visible {
    background: rgba(36, 52, 90, 0.12);
    color: var(--brand-dark);
  }
`;

const DropdownEmpty = styled.span`
  padding: 0.6rem 0.75rem;
  border-radius: 0.6rem;
  font-size: 0.9rem;
  color: #666d80;
  background: rgba(36, 52, 90, 0.06);
`;

function Header() {
  const { cartCount } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';
  const { categories } = useCatalog();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!dropdownRef.current) {
        return;
      }
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('click', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    if (categories.length === 0) {
      setIsDropdownOpen(false);
    }
  }, [categories]);

  const handleToggleDropdown = () => {
    setIsDropdownOpen((prev) => !prev);
  };

  const handleCloseDropdown = () => {
    setIsDropdownOpen(false);
  };

  const categoryTarget = (slug) => {
    if (!slug) {
      return { pathname: '/', hash: 'categorias' };
    }
    return { pathname: '/', search: `?categoria=${slug}`, hash: 'categorias' };
  };

  return (
    <StyledHeader aria-label="Barra de navegación principal">
      <div className="container py-3 d-flex flex-wrap align-items-center justify-content-between gap-3">
        <Brand to="/" aria-label="Volver al listado de productos">LFC Store</Brand>
        <nav className="d-flex flex-wrap align-items-center gap-3" aria-label="Enlaces principales">
          <NavItem to="/" end>
            Productos
          </NavItem>
          <DropdownWrapper ref={dropdownRef}>
            <DropdownToggle
              type="button"
              aria-haspopup="true"
              aria-expanded={isDropdownOpen}
              onClick={handleToggleDropdown}
            >
              Categorías
              <FiChevronDown aria-hidden="true" />
            </DropdownToggle>
            <DropdownMenu role="menu" $open={isDropdownOpen}>
              <DropdownItem to={categoryTarget('')} onClick={handleCloseDropdown} role="menuitem">
                Todas las categorías
              </DropdownItem>
              {categories.length > 0 ? (
                categories.map((category) => (
                  <DropdownItem
                    key={category.slug}
                    to={categoryTarget(category.slug)}
                    onClick={handleCloseDropdown}
                    role="menuitem"
                  >
                    <span>{category.label}</span>
                  </DropdownItem>
                ))
              ) : (
                <DropdownEmpty role="status">Sin categorías todavía</DropdownEmpty>
              )}
            </DropdownMenu>
          </DropdownWrapper>
          {isAdmin && (
            <NavItem to="/admin">
              Administración
            </NavItem>
          )}
          <CartLink to="/cart" aria-label="Ir al carrito">
            <FiShoppingCart aria-hidden="true" />
            Carrito
            <span className="badge bg-light text-dark border border-dark-subtle">{cartCount}</span>
          </CartLink>
          {isAuthenticated ? (
            <div className="d-flex align-items-center gap-2">
              <span className="text-dark small d-flex align-items-center gap-1" aria-live="polite">
                <FiUser aria-hidden="true" />
                {user?.name ?? user?.email}
              </span>
              <NavButton type="button" onClick={logout} aria-label="Cerrar sesión">
                <FiLogOut aria-hidden="true" />
                Salir
              </NavButton>
            </div>
          ) : (
            <NavLink to="/login" className="btn btn-sm btn-outline-dark d-flex align-items-center gap-2" aria-label="Ir a iniciar sesión">
              <FiLogIn aria-hidden="true" /> Ingresar
            </NavLink>
          )}
        </nav>
      </div>
    </StyledHeader>
  );
}

export default Header;
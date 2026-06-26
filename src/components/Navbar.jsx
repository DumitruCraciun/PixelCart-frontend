// src/components/Navbar.jsx

import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';

const Navbar = () => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const navigate = useNavigate();
  const location = useLocation(); // Capturăm locația curentă pentru a verifica link-urile active

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const itemCount = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  // Funcție să verifici dacă link-ul e activ
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar" style={styles.nav}>
      <div style={styles.container}>
        <Link to="/" style={styles.logo}>🛒 PixelCart v2.0</Link>
        <div style={styles.links}>
          <Link to="/products" className={`nav-link ${isActive('/products') ? 'active' : ''}`}>
            Products
          </Link>
          {user ? (
            <>
              <Link to="/orders" className={`nav-link ${isActive('/orders') ? 'active' : ''}`}>
                Orders
              </Link>
              <Link to="/cart" className={`nav-link ${isActive('/cart') ? 'active' : ''}`}>
                🛒 Cart ({itemCount})
              </Link>
              <button onClick={handleLogout} style={styles.logoutBtn}>
                Logout
              </button>
              <span style={styles.userName}>👋 {user.full_name}</span>
            </>
          ) : (
            <>
              <Link to="/login" className={`nav-link ${isActive('/login') ? 'active' : ''}`}>
                Login
              </Link>
              <Link to="/register" className={`nav-link ${isActive('/register') ? 'active' : ''}`}>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: '#2c3e50',
    padding: '1rem 0',
    color: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 20px',
    flexWrap: 'wrap',
  },
  logo: {
    color: 'white',
    fontSize: '1.5rem',
    textDecoration: 'none',
    fontWeight: 'bold',
  },
  links: {
    display: 'flex',
    gap: '20px',  // ← Spațiu între elemente
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  userName: {
    color: '#ecf0f1',
    marginLeft: '10px',
    fontSize: '14px',
  },
  logoutBtn: {
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    padding: '6px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'background-color 0.3s ease',
  },
};

export default Navbar;
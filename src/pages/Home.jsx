import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Home = () => {
  const [seconds, setSeconds] = useState(6);
  const [showRedirect, setShowRedirect] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // Afișează notificarea după 3 secunde
    const showTimer = setTimeout(() => setShowRedirect(true), 3000);
    
    // Numărătoare inversă
    const redirectTimer = setInterval(() => {
      setSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(redirectTimer);
          navigate('/products');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      clearTimeout(showTimer);
      clearInterval(redirectTimer);
    };
  }, [navigate]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Welcome to PixelCart! 🛒</h1>
      <p style={styles.subtitle}>
        Your online store for electronics, fashion, books & home goods
      </p>
      <div style={styles.features}>
        <div style={styles.featureCard}>
          <h3>📦 Premium Products</h3>
          <p>Wide range of quality products at excellent prices</p>
        </div>
        <div style={styles.featureCard}>
          <h3>🔒 Secure Payments</h3>
          <p>Secure transactions with Stripe for your peace of mind</p>
        </div>
        <div style={styles.featureCard}>
          <h3>🚀 Fast Delivery</h3>
          <p>Your orders arrive quickly and safely</p>
        </div>
      </div>

      <div style={styles.cta}>
        <Link to="/products" style={styles.ctaButton}>
          Browse Products →
        </Link>
      </div>

      <div style={styles.demoInfo}>
        <p>🔔 This is a demonstration for portfolio purposes only, created by Dumitru Craciun</p>
         🔑 Demo login: <strong>demo@demo.com</strong> / <strong>demo1234</strong>
      </div>

      {showRedirect && (
        <div style={styles.redirectToast}>
          <span>Redirecting to products in {seconds}s</span>
          <button onClick={() => navigate('/products')}>Skip</button>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '40px 0',
    textAlign: 'center',
  },
  title: {
    fontSize: '3rem',
    color: '#2c3e50',
    marginBottom: '20px',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#7f8c8d',
    marginBottom: '40px',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '30px',
    marginBottom: '40px',
  },
  featureCard: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '8px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease',
  },
  cta: {
    marginTop: '30px',
  },
  ctaButton: {
    display: 'inline-block',
    backgroundColor: '#3498db',
    color: 'white',
    padding: '15px 40px',
    borderRadius: '4px',
    textDecoration: 'none',
    fontSize: '1.2rem',
    transition: 'background-color 0.3s ease',
  },
  demoInfo: {
    marginTop: '40px',
    padding: '15px',
    backgroundColor: '#fef9e7',
    border: '1px solid #f1c40f',
    borderRadius: '4px',
    color: '#7d6608',
  },
   redirectToast: {
    position: 'fixed',
    bottom: '20px',
    right: '20px',
    backgroundColor: '#2c3e50',
    color: 'white',
    padding: '15px 25px',
    borderRadius: '8px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
    display: 'flex',
    alignItems: 'center',
    gap: '15px',
    animation: 'slideIn 0.5s ease',
  },
};

export default Home;
// src/pages/Checkout.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import apiClient from '../api/client';

const Checkout = () => {
  const { cart, loading } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
    if (!cart.items || cart.items.length === 0) {
      navigate('/products');
    }
  }, [user, cart, navigate]);

  const totalPrice = cart.items?.reduce(
    (sum, item) => sum + parseFloat(item.price) * item.quantity,
    0
  ) || 0;

  const handleCheckout = async () => {
    setProcessing(true);
    setError('');

    try {
      const response = await apiClient.post('/payment/create-checkout-session', {
        items: cart.items.map(item => ({
          id: item.product_id,
          name: item.name,
          price: item.price,
          quantity: item.quantity,
          image_url: item.image_url,
        })),
      });

      if (response.data && response.data.url) {
        window.location.href = response.data.url;
      } else {
        setError('Failed to initiate payment. Please try again.');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Payment processing error');
      console.error('Checkout error:', err);
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return <div style={styles.loading}>Loading...</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Checkout</h1>
      
      {error && <div style={styles.error}>{error}</div>}

      <p style={styles.cardNote}>
        ℹ️ Use the test cards above. No real charges will be made.
      </p>

      <div style={styles.cardInfo}>
        <h4 style={styles.cardInfoTitle}>💳 Test Cards</h4>
        <div style={styles.cardInfoContent}>
          <div style={styles.cardItem}>
            <span><strong>✅ Success:</strong> 4242 4242 4242 4242</span>
            <span style={styles.cardDetail}>Exp: 12/34 • CVC: 123</span>
          </div>
          <div style={styles.cardItem}>
            <span><strong>❌ Decline:</strong> 4000 0000 0000 0002</span>
            <span style={styles.cardDetail}>Exp: 12/34 • CVC: 123</span>
          </div>
          <div style={styles.cardItem}>
            <span><strong>🔐 3D Secure:</strong> 4000 0000 0000 3220</span>
            <span style={styles.cardDetail}>Exp: 12/34 • CVC: 123</span>
          </div>
        </div>
      </div>

      <div style={styles.summary}>
        <h2 style={styles.summaryTitle}>Order Summary</h2>
        {cart.items?.map((item) => (
          <div key={item.product_id} style={styles.item}>
            <span>{item.name} x{item.quantity}</span>
            <span>£{parseFloat(item.price * item.quantity).toFixed(2)}</span>
          </div>
        ))}
        <div style={styles.total}>
          <strong>Total:</strong>
          <strong>£{totalPrice.toFixed(2)}</strong>
        </div>
      </div>

      <button
        onClick={handleCheckout}
        style={styles.checkoutButton}
        disabled={processing}
      >
        {processing ? 'Processing...' : 'Proceed to Payment'}
      </button>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px 0',
    maxWidth: '600px',
    margin: '0 auto',
  },
  title: {
    marginBottom: '30px',
    color: '#2c3e50',
    textAlign: 'center',
  },
  summary: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '20px',
  },
  summaryTitle: {
    marginBottom: '15px',
    color: '#2c3e50',
  },
  item: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '10px 0',
    borderBottom: '1px solid #ecf0f1',
  },
  total: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '15px 0 5px 0',
    fontSize: '1.2rem',
    borderTop: '2px solid #2c3e50',
    marginTop: '10px',
  },
  checkoutButton: {
    width: '100%',
    padding: '15px',
    backgroundColor: '#2ecc71',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    fontSize: '1.2rem',
    cursor: 'pointer',
    transition: 'background-color 0.3s ease',
  },
  error: {
    backgroundColor: '#fde8e8',
    color: '#c0392b',
    padding: '10px',
    borderRadius: '4px',
    marginBottom: '20px',
    textAlign: 'center',
  },
  loading: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '1.2rem',
    color: '#7f8c8d',
  },
  cardInfo: {
  backgroundColor: '#f8f9fa',
  padding: '15px',
  borderRadius: '8px',
  marginBottom: '20px',
  border: '1px solid #e9ecef',
},
  cardInfoTitle: {
    fontSize: '0.9rem',
    color: '#495057',
    marginBottom: '10px',
  },
  cardInfoContent: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  cardItem: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '0.85rem',
    color: '#212529',
    padding: '4px 0',
  },
  cardDetail: {
    color: '#6c757d',
    fontSize: '0.8rem',
  },
  cardNote: {
    fontSize: '1rem',
    color: '#6c757d',
    marginTop: '5px',
    fontStyle: 'italic',
  },
};

export default Checkout;
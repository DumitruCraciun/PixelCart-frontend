// src/pages/OrderSuccess.jsx
import React, { useEffect, useState, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import apiClient from '../api/client';

const OrderSuccess = () => {
  const [searchParams] = useSearchParams();
  const sessionId = searchParams.get('session_id');
  const { clearCart } = useCart();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const verifyOrder = useCallback(async () => {
    try {
      const response = await apiClient.get(`/payment/verify-order?session_id=${sessionId}`);
      if (response.data.success) {
        setOrder(response.data.order);
        clearCart();
      } else {
        setError('Order not found');
      }
    } catch (err) {
      setError('Failed to verify order');
      console.error('Verify order error:', err);
    } finally {
      setLoading(false);
    }
  }, [sessionId, clearCart]);

  useEffect(() => {
    if (sessionId) {
      verifyOrder();
    } else {
      setError('No session ID found');
      setLoading(false);
    }
  }, [sessionId, verifyOrder]);

  if (loading) {
    return <div style={styles.container}>Verifying your order...</div>;
  }

  if (error) {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>Something went wrong</h1>
        <p>{error}</p>
        <Link to="/products" style={styles.button}>Back to Products</Link>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.successIcon}>✅</div>
      <h1 style={styles.title}>Order Confirmed!</h1>
      <p style={styles.message}>Thank you for your purchase. Your order has been placed successfully.</p>
      
      {order && (
        <div style={styles.summary}>
          <p><strong>Order ID:</strong> #{order.id}</p>
          <p><strong>Total:</strong> £{parseFloat(order.total_amount).toFixed(2)}</p>
          <p><strong>Status:</strong> {order.status}</p>
          <p><strong>Date:</strong> {new Date(order.created_at).toLocaleString()}</p>
        </div>
      )}
      
      <Link to="/orders" style={styles.button}>View My Orders</Link>
      <Link to="/products" style={styles.buttonSecondary}>Continue Shopping</Link>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '600px',
    margin: '40px auto',
    padding: '20px',
    textAlign: 'center',
  },
  successIcon: {
    fontSize: '4rem',
    marginBottom: '20px',
  },
  title: {
    color: '#2c3e50',
    marginBottom: '15px',
  },
  message: {
    color: '#7f8c8d',
    marginBottom: '30px',
  },
  summary: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    marginBottom: '30px',
    textAlign: 'left',
  },
  button: {
    display: 'inline-block',
    padding: '12px 30px',
    backgroundColor: '#2ecc71',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
    marginRight: '10px',
  },
  buttonSecondary: {
    display: 'inline-block',
    padding: '12px 30px',
    backgroundColor: '#3498db',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
  },
};

export default OrderSuccess;
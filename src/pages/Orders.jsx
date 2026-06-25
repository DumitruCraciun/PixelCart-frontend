import React, { useState, useEffect } from 'react';
import { ordersAPI } from '../api/auth';
import { useAuth } from '../contexts/AuthContext';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user]);

const fetchOrders = async () => {
  try {
    setLoading(true);
    const response = await ordersAPI.getMyOrders();
    
    // 🔥 AICI E PROBLEMA - backend returnează { success: true, orders: [...] }
    // Trebuie să extragem orders din response.data
    if (response.data && response.data.orders) {
      setOrders(response.data.orders);
    } else if (Array.isArray(response.data)) {
      setOrders(response.data);
    } else {
      setOrders([]);
      console.error('Unexpected orders response:', response.data);
    }
    setError(null);
  } catch (err) {
    setError('Failed to load orders. Please try again.');
    console.error('Error fetching orders:', err);
  } finally {
    setLoading(false);
  }
};

  if (!user) {
    return (
      <div style={styles.container}>
        <h2>My Orders</h2>
        <p style={styles.message}>
          Please login to view your orders.
        </p>
      </div>
    );
  }

  if (loading) {
    return <div style={styles.loading}>Loading your orders...</div>;
  }

  if (error) {
    return <div style={styles.error}>{error}</div>;
  }

  if (orders.length === 0) {
    return (
      <div style={styles.container}>
        <h2>My Orders</h2>
        <p style={styles.message}>You haven't placed any orders yet. Go to products and make your first order!</p>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>My Orders</h2>
      <div style={styles.ordersList}>
        {orders.map((order) => (
          <div key={order.id} style={styles.orderCard}>
            <div style={styles.orderHeader}>
              <div>
                <strong>Order #{order.id}</strong>
                <span style={styles.orderDate}>
                  {new Date(order.created_at).toLocaleDateString('en-US')}
                </span>
              </div>
              <span style={order.status === 'completed' ? styles.statusComplete : styles.statusPending}>
                {order.status === 'completed' ? '✅ Completed' : '⏳ Processing'}
              </span>
            </div>
            <div style={styles.orderItems}>
              {order.items.map((item) => (
                <div key={item.id} style={styles.orderItem}>
                  <span>{item.product_name} x{item.quantity}</span>
                  <span>£{parseFloat(item.unit_price || item.price || 0).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div style={styles.orderTotal}>
              <strong>Total:</strong>
              <strong>£{parseFloat(order.total_amount).toFixed(2)}</strong>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '20px 0',
  },
  title: {
    marginBottom: '30px',
    color: '#2c3e50',
  },
  ordersList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  orderCard: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  orderHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
    paddingBottom: '10px',
    borderBottom: '1px solid #ecf0f1',
  },
  orderDate: {
    marginLeft: '15px',
    color: '#7f8c8d',
    fontSize: '0.9rem',
  },
  statusComplete: {
    backgroundColor: '#d5f5e3',
    color: '#27ae60',
    padding: '5px 10px',
    borderRadius: '4px',
    fontSize: '0.9rem',
  },
  statusPending: {
    backgroundColor: '#fdebd0',
    color: '#e67e22',
    padding: '5px 10px',
    borderRadius: '4px',
    fontSize: '0.9rem',
  },
  orderItems: {
    marginBottom: '15px',
  },
  orderItem: {
    display: 'flex',
    justifyContent: 'space-between',
    padding: '5px 0',
    borderBottom: '1px solid #f8f9fa',
  },
  orderTotal: {
    display: 'flex',
    justifyContent: 'space-between',
    paddingTop: '15px',
    borderTop: '2px solid #ecf0f1',
    fontSize: '1.1rem',
  },
  loading: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '1.2rem',
    color: '#7f8c8d',
  },
  error: {
    textAlign: 'center',
    padding: '50px',
    color: '#e74c3c',
  },
  message: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '1.1rem',
    color: '#7f8c8d',
  },
};

export default Orders;
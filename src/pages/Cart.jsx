import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Cart = () => {
  const { cart, loading, updateQuantity, removeFromCart, clearCart } = useCart();
  const { user } = useAuth();

  if (!user) {
    return (
      <div style={styles.container}>
        <h2>Your Cart</h2>
        <p style={styles.emptyMessage}>
          Please <Link to="/login">login</Link> to view your cart.
        </p>
      </div>
    );
  }

  if (loading) {
    return <div style={styles.loading}>Loading your cart...</div>;
  }

  if (!cart.items || cart.items.length === 0) {
    return (
      <div style={styles.container}>
        <h2>Your Cart</h2>
        <p style={styles.emptyMessage}>Your cart is empty. Go to <Link to="/products">products</Link> to add something!</p>
      </div>
    );
  }

  const totalPrice = cart.items.reduce(
    (sum, item) => sum + parseFloat(item.price) * item.quantity,
    0
  );

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Your Cart</h2>
      <div style={styles.cartItems}>
        {cart.items.map((item) => (
          <div key={item.product_id} style={styles.cartItem}>
            <div style={styles.itemInfo}>
              <h4>{item.name}</h4>
              <p style={styles.itemPrice}>${parseFloat(item.price).toFixed(2)}</p>
            </div>
            <div style={styles.itemControls}>
              <button
                onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                style={styles.quantityBtn}
              >
                -
              </button>
              <span style={styles.quantity}>{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                style={styles.quantityBtn}
              >
                +
              </button>
              <button
                onClick={() => removeFromCart(item.product_id)}
                style={styles.removeBtn}
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div style={styles.cartSummary}>
        <div style={styles.total}>
          <h3>Total:</h3>
          <h3>${totalPrice.toFixed(2)}</h3>
        </div>
        <div style={styles.actions}>
          <button onClick={clearCart} style={styles.clearBtn}>
            Clear Cart
          </button>
          <Link to="/checkout" style={styles.checkoutBtn}>
            Proceed to Checkout
          </Link>
        </div>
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
  cartItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
    marginBottom: '30px',
  },
  cartItem: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  itemInfo: {
    flex: '1',
    minWidth: '150px',
  },
  itemPrice: {
    fontWeight: 'bold',
    color: '#2c3e50',
  },
  itemControls: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  quantityBtn: {
    padding: '5px 12px',
    backgroundColor: '#ecf0f1',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  quantity: {
    padding: '0 10px',
    fontWeight: 'bold',
  },
  removeBtn: {
    padding: '5px 15px',
    backgroundColor: '#e74c3c',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  cartSummary: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  total: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '20px',
    fontSize: '1.2rem',
  },
  actions: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px',
    flexWrap: 'wrap',
  },
  clearBtn: {
    padding: '10px 20px',
    backgroundColor: '#95a5a6',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  checkoutBtn: {
    padding: '10px 20px',
    backgroundColor: '#2ecc71',
    color: 'white',
    textDecoration: 'none',
    borderRadius: '4px',
    textAlign: 'center',
  },
  loading: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '1.2rem',
    color: '#7f8c8d',
  },
  emptyMessage: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '1.1rem',
    color: '#7f8c8d',
  },
};

export default Cart;
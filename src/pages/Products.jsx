import React, { useState, useEffect } from 'react';
import { productsAPI } from '../api/auth';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const { addToCart } = useCart();
  const { user } = useAuth();

  // Categories for filtering - trebuie să fie identice cu cele din baza de date
  const categories = ['All', 'electronics', 'clothing', 'home', 'books'];

  useEffect(() => {
    fetchProducts();
  }, []);

  // Filter products when category changes or products update
  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter(
        product => product.category === selectedCategory
      );
      setFilteredProducts(filtered);
    }
  }, [selectedCategory, products]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getAll();
      
      if (response.data && response.data.products) {
        setProducts(response.data.products);
        // Pentru debugging: vezi ce categorii ai în baza de date
        const categoriesInDb = [...new Set(response.data.products.map(p => p.category))];
        console.log('Categories in database:', categoriesInDb);
        console.log('All products:', response.data.products);
      } else {
        setProducts([]);
        console.error('Unexpected response format:', response.data);
      }
      setError(null);
    } catch (err) {
      setError('Failed to load products. Please try again.');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (productId) => {
    await addToCart(productId, 1);
  };

  const handleCategoryFilter = (category) => {
    setSelectedCategory(category);
  };

  if (loading) {
    return <div style={styles.loading}>Loading products...</div>;
  }

  if (error) {
    return <div style={styles.error}>{error}</div>;
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Our Products</h1>
      
      {/* Category Filters */}
      <div style={styles.filterContainer}>
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => handleCategoryFilter(category)}
            style={{
              ...styles.filterButton,
              ...(selectedCategory === category ? styles.filterButtonActive : {})
            }}
          >
            {category === 'All' ? 'All Products' : category.charAt(0).toUpperCase() + category.slice(1)}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <p style={styles.emptyMessage}>
          {selectedCategory === 'All' 
            ? 'No products available.' 
            : `No products found in "${selectedCategory}" category.`}
        </p>
      ) : (
        <div style={styles.grid}>
          {filteredProducts.map((product) => (
            //<div key={product.id} style={styles.card}>
            <div key={product.id} className="product-card" style={styles.card}>
              <img 
                src={product.image_url || 'https://via.placeholder.com/300x200'} 
                alt={product.name}
                style={styles.image}
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/300x200?text=No+Image';
                }}
              />
              <div style={styles.cardContent}>
                <h3 style={styles.productName}>{product.name}</h3>
                <p style={styles.category}>{product.category}</p>
                <p style={styles.price}>£{parseFloat(product.price).toFixed(2)}</p>
                <button 
                  onClick={() => handleAddToCart(product.id)}
                  style={styles.addButton}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    padding: '20px 0',
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#2c3e50',
  },
  filterContainer: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
    marginBottom: '30px',
    flexWrap: 'wrap',
  },
  filterButton: {
    padding: '10px 25px',
    backgroundColor: '#ecf0f1',
    border: 'none',
    borderRadius: '25px',
    cursor: 'pointer',
    fontSize: '16px',
    color: '#2c3e50',
    transition: 'all 0.3s ease',
    fontWeight: '500',
    '&:hover': {
      backgroundColor: '#bdc3c7',
    },
  },
  filterButtonActive: {
    backgroundColor: '#3498db',
    color: 'white',
    '&:hover': {
      backgroundColor: '#2980b9',
    },
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
    gap: '30px',
  },
  card: {
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease',
    '&:hover': {
      transform: 'translateY(-5px)',
      boxShadow: '0 4px 20px rgba(0,0,0,0.15)',
    },
  },
  image: {
    width: '100%',
    height: '200px',
    objectFit: 'cover',
  },
  cardContent: {
    padding: '20px',
  },
  productName: {
    fontSize: '1.2rem',
    marginBottom: '5px',
    color: '#2c3e50',
  },
  category: {
    display: 'inline-block',
    backgroundColor: '#ecf0f1',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '0.8rem',
    color: '#7f8c8d',
    marginBottom: '10px',
    textTransform: 'capitalize',
  },
  price: {
    fontSize: '1.3rem',
    fontWeight: 'bold',
    color: '#2c3e50',
    marginBottom: '15px',
  },
  addButton: {
    width: '100%',
    padding: '10px',
    backgroundColor: '#3498db',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '1rem',
    transition: 'background-color 0.3s ease',
    '&:hover': {
      backgroundColor: '#2980b9',
    },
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
  emptyMessage: {
    textAlign: 'center',
    padding: '50px',
    fontSize: '1.1rem',
    color: '#7f8c8d',
  },
};

export default Products;
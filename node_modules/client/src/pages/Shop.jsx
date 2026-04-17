import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

export default function Shop({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/products')
      .then((res) => {
        if (!res.ok) {
          throw new Error('Failed to load products');
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError('Unable to load products right now. Please try again later.');
        setLoading(false);
      });
  }, []);

  return (
    <div className="container section">
      <h1 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px' }}>Our Collection</h1>

      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading exquisite chocolates...</p>
      ) : error ? (
        <p style={{ textAlign: 'center', color: '#cc5252' }}>{error}</p>
      ) : products.length === 0 ? (
        <p style={{ textAlign: 'center' }}>No chocolates available yet. Please check back soon.</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
          {products.map((product) => (
            <ProductCard key={product._id} product={product} onAdd={addToCart} />
          ))}
        </div>
      )}
    </div>
  );
}

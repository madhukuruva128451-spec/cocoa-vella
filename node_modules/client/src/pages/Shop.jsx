import { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';

export default function Shop({ addToCart }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div className="container section">
      <h1 style={{ fontSize: '3rem', textAlign: 'center', marginBottom: '50px' }}>Our Collection</h1>
      {loading ? (
        <p style={{ textAlign: 'center' }}>Loading exquisite chocolates...</p>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '30px' }}>
          {products.map(product => (
            <ProductCard key={product._id} product={product} onAdd={addToCart} />
          ))}
        </div>
      )}
    </div>
  );
}

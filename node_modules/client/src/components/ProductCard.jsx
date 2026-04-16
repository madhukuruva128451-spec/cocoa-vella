export default function ProductCard({ product, onAdd }) {
  return (
    <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: 'var(--shadow-sm)', transition: 'var(--transition)' }} 
         onMouseOver={e => e.currentTarget.style.transform = 'translateY(-5px)'}
         onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}>
      <img src={product.image} alt={product.name} style={{ width: '100%', height: '250px', objectFit: 'cover' }} />
      <div style={{ padding: '20px' }}>
        <span style={{ fontSize: '0.8rem', color: 'var(--color-gold)', textTransform: 'uppercase', letterSpacing: '1px' }}>{product.category}</span>
        <h3 style={{ margin: '10px 0', fontSize: '1.2rem' }}>{product.name}</h3>
        <p style={{ color: 'var(--color-text-light)', fontSize: '0.9rem', marginBottom: '20px', minHeight: '65px' }}>{product.description}</p>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 'bold', fontSize: '1.1rem' }}>₹{product.price.toFixed(2)}</span>
          <button onClick={() => onAdd(product)} className="btn btn-primary" style={{ padding: '8px 15px', fontSize: '0.8rem' }}>Add</button>
        </div>
      </div>
    </div>
  );
}

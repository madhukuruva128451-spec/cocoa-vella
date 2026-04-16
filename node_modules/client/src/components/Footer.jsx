export default function Footer() {
  return (
    <footer style={{ backgroundColor: 'var(--color-dark)', color: 'var(--color-cream)', padding: '60px 0 20px', marginTop: 'auto' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '40px', marginBottom: '40px' }}>
        <div>
          <h2 style={{ color: 'var(--color-gold)', marginBottom: '20px', fontSize: '1.5rem' }}>Cocoa Veda</h2>
          <p style={{ color: 'rgba(249, 246, 240, 0.7)' }}>Crafting indulgence and joy through the art of chocolate making since 2026.</p>
        </div>
        <div>
          <h3 style={{ color: 'var(--color-gold)', marginBottom: '20px' }}>Explore</h3>
          <ul style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li><a href="/shop" style={{ color: 'rgba(249, 246, 240, 0.7)' }}>Shop Collection</a></li>
            <li><a href="#" style={{ color: 'rgba(249, 246, 240, 0.7)' }}>Our Story</a></li>
            <li><a href="#" style={{ color: 'rgba(249, 246, 240, 0.7)' }}>Tasting Sessions</a></li>
          </ul>
        </div>
        <div>
          <h3 style={{ color: 'var(--color-gold)', marginBottom: '20px' }}>Contact</h3>
          <p style={{ color: 'rgba(249, 246, 240, 0.7)' }}>123 Confectionery Lane<br/>Sweet City, SC 12345<br/>hello@cocoaveda.in</p>
        </div>
      </div>
      <div style={{ textAlign: 'center', color: 'rgba(249, 246, 240, 0.5)', borderTop: '1px solid rgba(249, 246, 240, 0.1)', paddingTop: '20px' }}>
        <p>&copy; 2026 Cocoa Veda Chocolates. All rights reserved.</p>
      </div>
    </footer>
  );
}
